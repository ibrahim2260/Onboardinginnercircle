'use client'

import clsx from 'clsx'

interface Props {
  value: string[]
  onChange: (val: string[]) => void
  items: string[]
  error?: string
}

export default function Acknowledgements({ value = [], onChange, items, error }: Props) {
  function toggle(item: string) {
    if (value.includes(item)) {
      onChange(value.filter((v) => v !== item))
    } else {
      onChange([...value, item])
    }
  }

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const checked = value.includes(item)
        return (
          <button
            key={item}
            type="button"
            onClick={() => toggle(item)}
            className={clsx(
              'flex w-full items-start gap-3 rounded-lg border p-4 text-left transition-all',
              checked
                ? 'border-gold/50 bg-gold/5'
                : 'border-card-border bg-card hover:border-gold/30 hover:bg-card-hover',
            )}
          >
            <span
              className={clsx(
                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors',
                checked ? 'border-gold bg-gold' : 'border-subtle',
              )}
            >
              {checked && (
                <svg className="h-3 w-3 text-[#0A0A0A]" viewBox="0 0 12 10" fill="none">
                  <path d="M1 5l4 4 6-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className={clsx('text-sm leading-relaxed', checked ? 'text-[#F5F5F5]' : 'text-muted')}>
              {item}
            </span>
          </button>
        )
      })}
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
    </div>
  )
}
