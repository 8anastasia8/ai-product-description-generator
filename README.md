# DescribeAI — AI Product Description Generator

> Generate platform-optimized product descriptions in seconds using Claude AI.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwind-css)
![Claude AI](https://img.shields.io/badge/Claude-AI-orange?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)

## Features

- **4 platforms** — Etsy, Amazon, Shopify, Instagram (each with platform-specific prompting)
- **5 tones** — Warm & personal, Professional, Playful, Luxury, Minimal
- **One-click copy** — copy to clipboard instantly
- **Regenerate** — get a new version with one click
- **Word & character count** — know exactly what you're working with
- Clean, responsive UI built with Tailwind CSS

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [Anthropic Claude API](https://www.anthropic.com/)
- TypeScript

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/ai-product-description-generator.git
cd ai-product-description-generator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=your_api_key_here
```

Get your key at [console.anthropic.com](https://console.anthropic.com) — free credits included on signup.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/ai-product-description-generator)

1. Click the button above
2. Add `ANTHROPIC_API_KEY` in Vercel environment variables
3. Done — your app is live!

## Project Structure

```
app/
  page.tsx              # Main page
  layout.tsx            # Root layout
  globals.css           # Global styles
  api/
    generate/
      route.ts          # Server-side Anthropic API handler
components/
  PlatformSelector.tsx  # Platform selection UI
  ToneSelector.tsx      # Tone selection UI
  ResultCard.tsx        # Generated result display
```

## License

MIT — free to use, modify, and deploy.
