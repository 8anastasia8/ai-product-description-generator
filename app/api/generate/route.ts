import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const defaultClient = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(3, '1 d'),
  analytics: false,
})

const platformGuides: Record<string, string> = {
  Etsy: `Write a warm, story-driven Etsy listing description (150-200 words). Start with an emotional hook. Mention handmade/craft quality. Include who it's perfect for as a gift or personal treat. End with a gentle CTA. Use short paragraphs for readability.`,
  Amazon: `Write an Amazon product description. Start with a punchy title line in CAPS. Then provide 5 bullet points starting with bold keywords like "PREMIUM MATERIAL:", "PERFECT SIZE:", "EASY TO USE:", etc. End with a short paragraph. SEO-optimized, feature-focused, 160-200 words total.`,
  Shopify: `Write a clean Shopify product description (130-170 words). Lead with the key benefit in the first sentence. Follow with product details and materials. Add a lifestyle sentence about when/how to use it. End with a short CTA. Conversational but polished tone.`,
  Instagram: `Write an Instagram caption (80-110 words). Start with a punchy first line (hook). Describe the product with lifestyle angle. Add a call to action (link in bio / shop now). End with 6-8 relevant hashtags on a new line. Friendly and aspirational tone.`,
}

export async function POST(req: NextRequest) {
  try {
    const userApiKey = req.headers.get('x-user-api-key')

    if (!userApiKey) {
      const ip =
        req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
        req.headers.get('x-real-ip') ??
        '127.0.0.1'

      const { success, remaining, reset } = await ratelimit.limit(ip)

      if (!success) {
        return NextResponse.json(
          { error: 'rate_limit_exceeded', remaining: 0, reset },
          { status: 429 }
        )
      }
    }

    const { productName, productDetails, platform, tone } = await req.json()

    if (!productName || !platform || !tone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const client = userApiKey
      ? new Anthropic({ apiKey: userApiKey })
      : defaultClient

    const guide = platformGuides[platform] ?? platformGuides.Shopify

    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 600,
      system: `You are an expert e-commerce copywriter. ${guide} Tone: ${tone}. Return ONLY the description text — no labels, no intro phrases, no quotes around the text.`,
      messages: [
        {
          role: 'user',
          content: `Product: ${productName}\nDetails: ${productDetails || 'No additional details provided.'}\nPlatform: ${platform}\nTone: ${tone}`,
        },
      ],
    })

    const text = message.content
      .filter((b) => b.type === 'text')
      .map((b) => (b as { type: 'text'; text: string }).text)
      .join('')
      .trim()

    return NextResponse.json({ description: text })
  } catch (error) {
    console.error('Anthropic API error:', error)
    return NextResponse.json({ error: 'Failed to generate description' }, { status: 500 })
  }
}
