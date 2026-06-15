'use client'

import { UseFormRegisterReturn } from 'react-hook-form'
import clsx from 'clsx'

interface Props {
  registration: UseFormRegisterReturn
  type?: string
  placeholder?: string
  error?: string
}

export default function ShortText({ registration, type = 'text', placeholder, error }: Props) {
  return (
    <div>
      <input
        {...registration}
        type={type}
        placeholder={placeholder}
        className={clsx(
          'w-full rounded-lg border bg-card px-4 py-3 text-[#F5F5F5] placeholder-subtle text-sm outline-none transition-colors',
          error
            ? 'border-red-500 focus:border-red-400'
            : 'border-card-border focus:border-gold',
        )}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}
