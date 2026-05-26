'use client'

export const platforms = [
  {
    id: 'Etsy',
    label: 'Etsy',
    desc: 'Warm & story-driven',
    textAccent: 'text-orange-400',
    selectedBorder: 'border-orange-500/50',
    selectedBg: 'bg-orange-500/10',
    selectedRing: 'ring-orange-500/30',
  },
  {
    id: 'Amazon',
    label: 'Amazon',
    desc: 'SEO & keyword-rich',
    textAccent: 'text-amber-400',
    selectedBorder: 'border-amber-500/50',
    selectedBg: 'bg-amber-500/10',
    selectedRing: 'ring-amber-500/30',
  },
  {
    id: 'Shopify',
    label: 'Shopify',
    desc: 'Clean & benefit-led',
    textAccent: 'text-green-400',
    selectedBorder: 'border-green-500/50',
    selectedBg: 'bg-green-500/10',
    selectedRing: 'ring-green-500/30',
  },
  {
    id: 'Instagram',
    label: 'Instagram',
    desc: 'Lifestyle + hashtags',
    textAccent: 'text-pink-400',
    selectedBorder: 'border-pink-500/50',
    selectedBg: 'bg-pink-500/10',
    selectedRing: 'ring-pink-500/30',
  },
]

function PlatformIcon({ id }: { id: string }) {
  if (id === 'Etsy') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 pointer-events-none">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
      </svg>
    )
  }
  if (id === 'Amazon') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 pointer-events-none">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    )
  }
  if (id === 'Shopify') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 pointer-events-none">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 pointer-events-none">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
    </svg>
  )
}

interface Props {
  value: string
  onChange: (v: string) => void
}

export default function PlatformSelector({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {platforms.map((p) => {
        const selected = value === p.id
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            className={[
              'flex cursor-pointer flex-col items-start gap-1.5 rounded-xl border px-4 py-3 text-left transition-all duration-200',
              selected
                ? `${p.selectedBorder} ${p.selectedBg} ring-1 ${p.selectedRing}`
                : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8',
            ].join(' ')}
          >
            <span className={selected ? p.textAccent : 'text-slate-400'}>
              <PlatformIcon id={p.id} />
            </span>
            <span className={`text-sm font-semibold ${selected ? p.textAccent : 'text-slate-300'}`}>
              {p.label}
            </span>
            <span className="text-xs leading-tight text-slate-500">{p.desc}</span>
          </button>
        )
      })}
    </div>
  )
}
