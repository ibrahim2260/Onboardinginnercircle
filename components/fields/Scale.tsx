'use client'

import clsx from 'clsx'

interface Props {
  value: string
  onChange: (val: string) => void
  min?: number
  max?: number
  error?: string
}

export default function Scale({ value, onChange, min = 1, max = 5, error }: Props) {
  const steps = Array.from({ length: max - min + 1 }, (_, i) => String(i + min))

  return (
    <div>
      <div className="flex gap-2">
        {steps.map((step) => {
          const selected = value === step
          return (
            <button
              key={step}
              type="button"
              onClick={() => onChange(step)}
              className={clsx(
                'flex h-11 w-11 items-center justify-center rounded-lg border text-sm font-medium transition-all',
                selected
                  ? 'border-gold bg-gold text-[#0A0A0A]'
                  : 'border-card-border bg-card text-muted hover:border-gold/40 hover:text-[#F5F5F5]',
              )}
            >
              {step}
            </button>
          )
        })}
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-subtle">
        <span>Beginner</span>
        <span>Expert</span>
      </div>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  )
}
