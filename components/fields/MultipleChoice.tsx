'use client'

import clsx from 'clsx'

interface Props {
  value: string
  onChange: (val: string) => void
  options: string[]
  error?: string
}

export default function MultipleChoice({ value, onChange, options, error }: Props) {
  return (
    <div className="space-y-2">
      {options.map((option) => {
        const selected = value === option
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={clsx(
              'w-full rounded-lg border px-4 py-3 text-left text-sm transition-all',
              selected
                ? 'border-gold bg-gold/10 text-[#F5F5F5]'
                : 'border-card-border bg-card text-muted hover:border-gold/40 hover:bg-card-hover hover:text-[#F5F5F5]',
            )}
          >
            <span
              className={clsx(
                'mr-3 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border align-middle',
                selected ? 'border-gold bg-gold' : 'border-subtle',
              )}
            >
              {selected && <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />}
            </span>
            {option}
          </button>
        )
      })}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  )
}
