'use client'

import { useState } from 'react'
import Link from 'next/link'
import PlatformSelector from '@/components/PlatformSelector'
import ToneSelector from '@/components/ToneSelector'
import ResultCard from '@/components/ResultCard'

function BoltIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )
}

export default function GeneratePage() {
  const [productName, setProductName] = useState('')
  const [productDetails, setProductDetails] = useState('')
  const [platform, setPlatform] = useState('Etsy')
  const [tone, setTone] = useState('warm & personal')
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [rateLimited, setRateLimited] = useState(false)
  const [userApiKey, setUserApiKey] = useState('')
  const [showApiKeyInput, setShowApiKeyInput] = useState(false)

  const generate = async (apiKey?: string) => {
    if (!productName.trim()) {
      setError('Please enter a product name.')
      return
    }
    setError('')
    setRateLimited(false)
    setIsLoading(true)
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' }
      const key = apiKey ?? userApiKey
      if (key) headers['x-user-api-key'] = key

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers,
        body: JSON.stringify({ productName, productDetails, platform, tone }),
      })
      const data = await res.json()
      if (res.status === 429) {
        setRateLimited(true)
        setShowApiKeyInput(true)
        return
      }
      if (!res.ok) throw new Error(data.error)
      setResult(data.description)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleUseMyKey = () => {
    if (!userApiKey.trim()) return
    generate(userApiKey)
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-50">
      {/* Fixed background: dot grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* Fixed background: violet top glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 35% at 50% 0%, rgba(139,92,246,0.14) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 bg-[#0F172A]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex cursor-pointer items-center gap-1.5 text-sm text-slate-400 transition-colors duration-200 hover:text-slate-200"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Home
            </Link>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500">
                <BoltIcon className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-semibold text-white">DescribeAI</span>
            </div>
          </div>
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            Powered by Claude AI
          </span>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-10">
        {/* Hero */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            AI Product{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Description
            </span>{' '}
            Generator
          </h1>
          <p className="mt-3 text-slate-400">
            Turn product details into platform-optimized copy in seconds.
          </p>
        </div>

        {/* Form card */}
        <div className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">

          {/* Product name */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Product name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g. Handmade ceramic mug, Leather bifold wallet…"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
            />
          </div>

          {/* Product details */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Key details
              <span className="ml-1.5 text-xs font-normal text-slate-500">
                materials, size, color, who it&apos;s for
              </span>
            </label>
            <textarea
              value={productDetails}
              onChange={(e) => setProductDetails(e.target.value.slice(0, 400))}
              placeholder="e.g. Hand-thrown ceramic, 12oz, speckled blue glaze, microwave safe, made in Ukraine"
              rows={3}
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
            />
            <p className="mt-1 text-right text-xs text-slate-500">{productDetails.length} / 400</p>
          </div>

          {/* Platform */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Platform</label>
            <PlatformSelector value={platform} onChange={setPlatform} />
          </div>

          {/* Tone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Tone</label>
            <ToneSelector value={tone} onChange={setTone} />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          {/* Submit */}
          <button
            onClick={() => generate()}
            disabled={isLoading}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Writing your description…
              </>
            ) : (
              <>
                <BoltIcon className="h-4 w-4" />
                Generate description
              </>
            )}
          </button>
        </div>

        {/* Rate limit message */}
        {rateLimited && (
          <div className="mt-6 space-y-3">
            <p className="text-center text-sm font-medium text-slate-300">
              You've used all 3 free generations today 🎉
            </p>
            {showApiKeyInput && (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm space-y-3">
                <p className="text-sm font-medium text-slate-200">
                  Want unlimited generations? Add your own free Anthropic API key
                </p>
                <input
                  type="password"
                  value={userApiKey}
                  onChange={(e) => setUserApiKey(e.target.value)}
                  placeholder="sk-ant-..."
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                />
                <p className="text-xs text-slate-500">
                  Your key is never stored — it's only used for this request
                </p>
                <button
                  onClick={handleUseMyKey}
                  disabled={isLoading || !userApiKey.trim()}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Generating…
                    </>
                  ) : (
                    'Use my key'
                  )}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-6">
            <ResultCard
              platform={platform}
              tone={tone}
              text={result}
              onRegenerate={() => generate()}
              isLoading={isLoading}
            />
          </div>
        )}

        {/* Footer */}
        <p className="mt-10 text-center text-xs text-slate-600">
          Built with Next.js · Tailwind CSS · Claude AI
        </p>
      </div>
    </div>
  )
}
