'use client'

export const tones = [
  { id: 'warm & personal',  label: 'Warm & personal' },
  { id: 'professional',     label: 'Professional' },
  { id: 'playful & fun',    label: 'Playful' },
  { id: 'luxury & premium', label: 'Luxury' },
  { id: 'minimal & clean',  label: 'Minimal' },
]

interface Props {
  value: string
  onChange: (v: string) => void
}

export default function ToneSelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {tones.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onChange(t.id)}
          className={[
            'cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-all duration-200',
            value === t.id
              ? 'border-violet-500/50 bg-violet-500/15 font-medium text-violet-300'
              : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200',
          ].join(' ')}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
