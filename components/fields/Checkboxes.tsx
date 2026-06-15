'use client'

import clsx from 'clsx'

interface Props {
  value: string[]
  onChange: (val: string[]) => void
  options: string[]
  error?: string
}

export default function Checkboxes({ value = [], onChange, options, error }: Props) {
  function toggle(option: string) {
    if (value.includes(option)) {
      onChange(value.filter((v) => v !== option))
    } else {
      onChange([...value, option])
    }
  }

  return (
    <div className="space-y-2">
      {options.map((option) => {
        const checked = value.includes(option)
        return (
          <button
            key={option}
            type="button"
            onClick={() => toggle(option)}
            className={clsx(
              'w-full rounded-lg border px-4 py-3 text-left text-sm transition-all',
              checked
                ? 'border-gold bg-gold/10 text-[#F5F5F5]'
                : 'border-card-border bg-card text-muted hover:border-gold/40 hover:bg-card-hover hover:text-[#F5F5F5]',
            )}
          >
            <span
              className={clsx(
                'mr-3 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border align-middle',
                checked ? 'border-gold bg-gold' : 'border-subtle',
              )}
            >
              {checked && (
                <svg className="h-2.5 w-2.5 text-[#0A0A0A]" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            {option}
          </button>
        )
      })}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  )
}
