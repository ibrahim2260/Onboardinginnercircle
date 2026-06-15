'use client'

import { UseFormRegisterReturn } from 'react-hook-form'
import clsx from 'clsx'

interface Props {
  registration: UseFormRegisterReturn
  options: string[]
  placeholder?: string
  error?: string
}

export default function Dropdown({ registration, options, placeholder = 'Select an option…', error }: Props) {
  return (
    <div>
      <select
        {...registration}
        className={clsx(
          'w-full rounded-lg border bg-card px-4 py-3 text-sm outline-none transition-colors appearance-none cursor-pointer',
          error
            ? 'border-red-500 focus:border-red-400 text-[#F5F5F5]'
            : 'border-card-border focus:border-gold text-[#F5F5F5]',
        )}
        defaultValue=""
      >
        <option value="" disabled className="text-subtle">
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-card text-[#F5F5F5]">
            {opt}
          </option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}
