'use client'

import { UseFormRegisterReturn } from 'react-hook-form'
import clsx from 'clsx'

interface Props {
  registration: UseFormRegisterReturn
  placeholder?: string
  error?: string
  rows?: number
}

export default function LongText({ registration, placeholder, error, rows = 4 }: Props) {
  return (
    <div>
      <textarea
        {...registration}
        rows={rows}
        placeholder={placeholder}
        className={clsx(
          'w-full resize-none rounded-lg border bg-card px-4 py-3 text-[#F5F5F5] placeholder-subtle text-sm outline-none transition-colors leading-relaxed',
          error
            ? 'border-red-500 focus:border-red-400'
            : 'border-card-border focus:border-gold',
        )}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}
