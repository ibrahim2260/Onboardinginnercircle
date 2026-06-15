'use client'

import { Control, Controller, FieldErrors, UseFormRegister } from 'react-hook-form'
import { Section } from '@/config/questions'
import ShortText from '@/components/fields/ShortText'
import LongText from '@/components/fields/LongText'
import MultipleChoice from '@/components/fields/MultipleChoice'
import Checkboxes from '@/components/fields/Checkboxes'
import Scale from '@/components/fields/Scale'
import Dropdown from '@/components/fields/Dropdown'
import Acknowledgements from '@/components/fields/Acknowledgements'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FormValues = Record<string, any>

interface Props {
  section: Section
  register: UseFormRegister<FormValues>
  control: Control<FormValues>
  errors: FieldErrors<FormValues>
}

export default function SectionRenderer({ section, register, control, errors }: Props) {
  return (
    <div className="space-y-8">
      {section.fields.map((field) => {
        const error = errors[field.id]?.message as string | undefined

        return (
          <div key={field.id}>
            <label className="mb-2 block text-sm font-medium text-[#F5F5F5]">
              {field.label}
              {field.required && <span className="ml-1 text-gold">*</span>}
            </label>

            {field.helper && (
              <p className="mb-2.5 text-xs text-muted leading-relaxed">{field.helper}</p>
            )}

            {(field.type === 'short-text' || field.type === 'email' || field.type === 'phone' || field.type === 'date') && (
              <ShortText
                registration={register(field.id, {
                  required: field.required ? 'This field is required' : false,
                  ...(field.type === 'email' && {
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
                  }),
                })}
                type={field.type === 'email' ? 'email' : field.type === 'phone' ? 'tel' : field.type === 'date' ? 'date' : 'text'}
                error={error}
              />
            )}

            {field.type === 'long-text' && (
              <LongText
                registration={register(field.id, {
                  required: field.required ? 'This field is required' : false,
                })}
                error={error}
              />
            )}

            {field.type === 'dropdown' && (
              <Dropdown
                registration={register(field.id, {
                  required: field.required ? 'Please select an option' : false,
                })}
                options={field.options ?? []}
                error={error}
              />
            )}

            {field.type === 'multiple-choice' && (
              <Controller
                name={field.id}
                control={control}
                rules={{ required: field.required ? 'Please select an option' : false }}
                render={({ field: { value, onChange } }) => (
                  <MultipleChoice
                    value={value ?? ''}
                    onChange={onChange}
                    options={field.options ?? []}
                    error={error}
                  />
                )}
              />
            )}

            {field.type === 'checkboxes' && (
              <Controller
                name={field.id}
                control={control}
                rules={{
                  validate: field.required
                    ? (val: string[]) => (val?.length > 0 ? true : 'Please select at least one option')
                    : undefined,
                }}
                render={({ field: { value, onChange } }) => (
                  <Checkboxes
                    value={value ?? []}
                    onChange={onChange}
                    options={field.options ?? []}
                    error={error}
                  />
                )}
              />
            )}

            {field.type === 'scale' && (
              <Controller
                name={field.id}
                control={control}
                rules={{ required: field.required ? 'Please rate yourself' : false }}
                render={({ field: { value, onChange } }) => (
                  <Scale
                    value={value ?? ''}
                    onChange={onChange}
                    min={field.min ?? 1}
                    max={field.max ?? 5}
                    error={error}
                  />
                )}
              />
            )}

            {field.type === 'acknowledgements' && (
              <Controller
                name={field.id}
                control={control}
                rules={{
                  validate: (val: string[]) =>
                    val?.length === field.options?.length
                      ? true
                      : 'Please acknowledge all items to continue',
                }}
                render={({ field: { value, onChange } }) => (
                  <Acknowledgements
                    value={value ?? []}
                    onChange={onChange}
                    items={field.options ?? []}
                    error={error}
                  />
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
