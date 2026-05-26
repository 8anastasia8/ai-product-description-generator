import Link from 'next/link'

const platforms = [
  {
    name: 'Etsy',
    tagline: 'For artisan marketplace sellers',
    description:
      'Story-driven copy that resonates with craft lovers. Optimized with SEO-friendly tags and buyer-persona language that converts browsers into buyers.',
    textAccent: 'text-orange-400',
    bgAccent: 'bg-orange-500/10',
    borderAccent: 'border-orange-500/20',
    dotColor: 'bg-orange-400',
    tags: ['Handmade storytelling', 'SEO-optimized tags', 'Craft-buyer language'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
      </svg>
    ),
  },
  {
    name: 'Amazon',
    tagline: 'For marketplace dominance',
    description:
      "Bullet-point copy packed with high-converting keywords, feature highlights, and search-optimized language Amazon's algorithm rewards.",
    textAccent: 'text-amber-400',
    bgAccent: 'bg-amber-500/10',
    borderAccent: 'border-amber-500/20',
    dotColor: 'bg-amber-400',
    tags: ['Keyword-rich bullets', 'A+ content ready', 'Search-optimized'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    name: 'Shopify',
    tagline: 'For your own storefront',
    description:
      "Brand-voice copy with emotional hooks, urgency triggers, and conversion-focused language tailored to your store's unique identity.",
    textAccent: 'text-green-400',
    bgAccent: 'bg-green-500/10',
    borderAccent: 'border-green-500/20',
    dotColor: 'bg-green-400',
    tags: ['Brand voice copy', 'Conversion triggers', 'Urgency language'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    tagline: 'For social commerce',
    description:
      'Scroll-stopping captions with built-in hashtag strategy, on-brand aesthetic language, and a call-to-action that drives link-in-bio clicks.',
    textAccent: 'text-pink-400',
    bgAccent: 'bg-pink-500/10',
    borderAccent: 'border-pink-500/20',
    dotColor: 'bg-pink-400',
    tags: ['Scroll-stopping captions', 'Hashtag strategy', 'Social CTA'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
      </svg>
    ),
  },
]

const steps = [
  {
    title: 'Describe your product',
    description:
      "Enter your product name and key details — materials, size, who it's for, and what makes it special.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
      </svg>
    ),
  },
  {
    title: 'Choose your platform',
    description:
      "Select where you're selling. Each platform has unique buyer behavior, algorithm preferences, and copy conventions.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Get platform-ready copy',
    description:
      'Receive optimized descriptions in seconds. Copy, paste, and start selling — no editing required.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
]

const stats = [
  { value: '4', label: 'Platforms', sublabel: 'Etsy · Amazon · Shopify · Instagram' },
  { value: '< 3s', label: 'Generation time', sublabel: 'Near-instant results' },
  { value: '10+', label: 'Tone options', sublabel: 'Match your brand voice' },
  { value: 'Free', label: 'To get started', sublabel: 'No credit card required' },
]

function BoltIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-50 overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className="fixed top-4 left-4 right-4 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <img src="/favicon.svg" className="h-8 w-8 rounded-lg" alt="" />
            <span className="font-semibold text-white">DescribeAI</span>
          </div>

          <div className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            <a href="#platforms" className="cursor-pointer transition-colors duration-200 hover:text-white">
              Platforms
            </a>
            <a href="#how-it-works" className="cursor-pointer transition-colors duration-200 hover:text-white">
              How it works
            </a>
          </div>

          <Link
            href="/generate"
            className="cursor-pointer rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-600"
          >
            Try for free
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex min-h-screen items-center justify-center px-4 pb-16 pt-28">
        {/* Violet radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% -5%, rgba(139,92,246,0.22) 0%, transparent 65%)',
          }}
        />
        {/* Dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        <div className="relative mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-slow" />
            <span className="text-xs font-medium text-violet-300">Powered by Claude AI · Anthropic</span>
          </div>

          {/* Headline */}
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Write copy that sells.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              In seconds.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-400">
            AI-generated product descriptions optimized for{' '}
            <span className="font-medium text-orange-400">Etsy</span>,{' '}
            <span className="font-medium text-amber-400">Amazon</span>,{' '}
            <span className="font-medium text-green-400">Shopify</span>, and{' '}
            <span className="font-medium text-pink-400">Instagram</span>.
            {' '}Stop staring at a blank page — describe your product and let AI do the writing.
          </p>

          {/* CTAs */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/generate"
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-brand-500 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/25"
            >
              <BoltIcon className="h-4 w-4" />
              Start generating for free
            </Link>
            <a
              href="#how-it-works"
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 px-8 py-3.5 text-sm font-medium text-slate-300 transition-all duration-200 hover:border-white/25 hover:bg-white/5 hover:text-white"
            >
              See how it works
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>

          {/* Live preview card */}
          <div className="mx-auto mt-16 max-w-2xl">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left shadow-2xl backdrop-blur-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="text-xs font-medium text-amber-400">Amazon</span>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-slate-400">
                  Generated · 1.2s
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                <span className="font-semibold text-white">Handmade Ceramic Mug — 12oz Artisan Coffee Cup</span>
                <br /><br />
                Start your morning right with this hand-thrown ceramic mug, crafted to bring warmth and charm to every sip.
                Made from premium stoneware with a speckled blue glaze, this 12oz mug is microwave and dishwasher safe for everyday ease.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['handmade mug', 'ceramic coffee cup', 'artisan pottery', 'stoneware mug', 'unique gift'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs text-amber-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Platforms ── */}
      <section id="platforms" className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-violet-400">
              Optimized for every channel
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">One tool. Four platforms.</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Each platform has unique buyer behavior and content conventions.
              DescribeAI tailors your copy to match — automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {platforms.map((platform) => (
              <div
                key={platform.name}
                className={`cursor-default rounded-2xl border ${platform.borderAccent} ${platform.bgAccent} p-6 transition-all duration-200 hover:scale-[1.02] hover:shadow-xl`}
              >
                <div
                  className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${platform.borderAccent} ${platform.bgAccent} ${platform.textAccent}`}
                >
                  {platform.icon}
                </div>
                <h3 className={`mb-1 font-semibold ${platform.textAccent}`}>{platform.name}</h3>
                <p className="mb-4 text-xs text-slate-500">{platform.tagline}</p>
                <p className="mb-4 text-sm leading-relaxed text-slate-400">{platform.description}</p>
                <div className="flex flex-col gap-1.5">
                  {platform.tags.map((tag) => (
                    <div key={tag} className="flex items-center gap-2">
                      <div className={`h-1 w-1 shrink-0 rounded-full ${platform.dotColor}`} />
                      <span className="text-xs text-slate-400">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="px-4 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-violet-400">Simple by design</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">From idea to copy in 3 steps</h2>
          </div>

          <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3">
            {/* Two connector segments, desktop only — one between each pair of icons.
                Rendered before the steps so icons layer on top in DOM order. */}
            <div
              className="absolute top-8 hidden h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent md:block"
              style={{ left: 'calc(16.67% + 2rem)', right: 'calc(50% + 2rem)' }}
            />
            <div
              className="absolute top-8 hidden h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent md:block"
              style={{ left: 'calc(50% + 2rem)', right: 'calc(16.67% + 2rem)' }}
            />

            {steps.map((step, i) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                  {step.icon}
                  <span className="absolute -right-2.5 -top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-violet-500 text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mb-2 font-semibold text-white">{step.title}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/generate"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-500 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/25"
            >
              <BoltIcon className="h-4 w-4" />
              Try it now — it&apos;s free
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 gap-8 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="mb-1 text-3xl font-bold text-white">{stat.value}</div>
                <div className="mb-0.5 text-sm font-medium text-slate-300">{stat.label}</div>
                <div className="text-xs text-slate-500">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="relative overflow-hidden rounded-3xl border border-violet-500/20 p-12"
            style={{
              background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.08) 100%)',
            }}
          >
            <div
              className="pointer-events-none absolute -top-20 left-1/2 h-40 w-80 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
              style={{ background: 'linear-gradient(to right, #8B5CF6, #06B6D4)' }}
            />
            <div className="relative">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to write descriptions
                <br />
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  that actually convert?
                </span>
              </h2>
              <p className="mx-auto mb-8 max-w-md text-slate-400">
                No credit card. No signup walls. Just AI-powered copy that fits your platform and tone — instantly.
              </p>
              <Link
                href="/generate"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-500 px-8 py-3.5 font-semibold text-white transition-all duration-200 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/25"
              >
                <BoltIcon className="h-4 w-4" />
                Generate my first description
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <img src="/favicon.svg" className="h-6 w-6 rounded-md" alt="" />
            <span className="text-slate-400">DescribeAI</span>
            <span className="text-slate-700">·</span>
            <span>Built with Next.js · Tailwind · Claude AI</span>
          </div>
          <Link href="/generate" className="cursor-pointer transition-colors duration-200 hover:text-slate-300">
            Launch App →
          </Link>
        </div>
      </footer>
    </div>
  )
}
