'use client'

import { useState } from 'react'

interface Props {
  platform: string
  tone: string
  text: string
  onRegenerate: () => void
  isLoading: boolean
}

const platformStyle: Record<string, { dot: string; text: string; badge: string }> = {
  Etsy:      { dot: 'bg-orange-400', text: 'text-orange-400', badge: 'border-orange-500/20 bg-orange-500/10 text-orange-300' },
  Amazon:    { dot: 'bg-amber-400',  text: 'text-amber-400',  badge: 'border-amber-500/20  bg-amber-500/10  text-amber-300'  },
  Shopify:   { dot: 'bg-green-400',  text: 'text-green-400',  badge: 'border-green-500/20  bg-green-500/10  text-green-300'  },
  Instagram: { dot: 'bg-pink-400',   text: 'text-pink-400',   badge: 'border-pink-500/20   bg-pink-500/10   text-pink-300'   },
}

const fallbackStyle = { dot: 'bg-violet-400', text: 'text-violet-400', badge: 'border-violet-500/20 bg-violet-500/10 text-violet-300' }

export default function ResultCard({ platform, tone, text, onRegenerate, isLoading }: Props) {
  const [copied, setCopied] = useState(false)
  const colors = platformStyle[platform] ?? fallbackStyle

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="animate-fade-up overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
      {/* Card header */}
      <div className="flex items-center justify-between border-b border-white/5 bg-white/3 px-5 py-3">
        <div className="flex items-center gap-2.5">
          <div className={`h-2 w-2 rounded-full ${colors.dot}`} />
          <span className={`text-sm font-semibold ${colors.text}`}>{platform}</span>
          <span className={`rounded-full border px-2 py-0.5 text-xs ${colors.badge}`}>{tone}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onRegenerate}
            disabled={isLoading}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400 transition-all duration-200 hover:border-white/20 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Regenerate
          </button>
          <button
            onClick={handleCopy}
            className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200
              ${copied
                ? 'border-brand-500 bg-brand-500 text-white'
                : 'border-brand-500/40 bg-brand-500/15 text-brand-400 hover:bg-brand-500 hover:text-white'}`}
          >
            {copied ? (
              <>
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Result text */}
      <div className="px-5 py-4">
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-300">{text}</p>
      </div>

      {/* Footer stats */}
      <div className="border-t border-white/5 bg-white/3 px-5 py-2">
        <span className="text-xs text-slate-600">
          {text.split(' ').length} words · {text.length} characters
        </span>
      </div>
    </div>
  )
}
