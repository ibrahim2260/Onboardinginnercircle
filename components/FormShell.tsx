'use client'

import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { AnimatePresence, motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { sections } from '@/config/questions'
import SectionRenderer from '@/components/SectionRenderer'
import { saveDraft, loadDraft, clearDraft } from '@/lib/draft'
import clsx from 'clsx'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FormValues = Record<string, any>

export default function FormShell() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const draftLoadedRef = useRef(false)

  const {
    register,
    control,
    trigger,
    getValues,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ mode: 'onTouched' })

  // Restore draft on first mount
  useEffect(() => {
    if (draftLoadedRef.current) return
    draftLoadedRef.current = true
    const draft = loadDraft()
    if (draft) reset(draft)
  }, [reset])

  // Auto-save draft on any change (debounced 800ms)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    const subscription = { active: true }
    const interval = setInterval(() => {
      if (subscription.active) saveDraft(getValues())
    }, 800)
    return () => {
      subscription.active = false
      clearInterval(interval)
    }
  }, [getValues])

  const section = sections[currentIndex]
  const isLast = currentIndex === sections.length - 1
  const progress = ((currentIndex + 1) / sections.length) * 100

  async function handleNext() {
    const fieldIds = section.fields.map((f) => f.id)
    const valid = await trigger(fieldIds)
    if (!valid) return

    // After Section 1 (index 0), fire partial capture
    if (currentIndex === 0) {
      const values = getValues()
      fetch('/api/capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      }).catch(() => {/* fire-and-forget */})
    }

    setDirection(1)
    setCurrentIndex((i) => i + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleBack() {
    setDirection(-1)
    setCurrentIndex((i) => i - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit() {
    const fieldIds = section.fields.map((f) => f.id)
    const valid = await trigger(fieldIds)
    if (!valid) return

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const values = getValues()
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? 'Submission failed')
      }

      clearDraft()
      router.push('/thank-you')
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setIsSubmitting(false)
    }
  }

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -40 : 40, opacity: 0 }),
  }

  return (
    <div className="min-h-screen">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-card-border">
        <motion.div
          className="h-full bg-gold"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      <div className="mx-auto max-w-2xl px-4 py-16">
        {/* Section counter */}
        <div className="mb-8 flex items-center justify-between">
          <span className="text-xs font-mono text-subtle tracking-widest uppercase">
            {String(currentIndex + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
          </span>
          <span className="text-xs text-subtle">{Math.round(progress)}% complete</span>
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {/* Section header */}
            <div className="mb-8">
              <h2 className="mb-2 text-2xl font-semibold text-[#F5F5F5] tracking-tight">
                {section.title}
              </h2>
              {section.description && (
                <p className="text-sm text-muted leading-relaxed">{section.description}</p>
              )}
            </div>

            {/* Fields */}
            <SectionRenderer
              section={section}
              register={register}
              control={control}
              errors={errors}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentIndex === 0}
            className={clsx(
              'rounded-lg border border-card-border px-5 py-2.5 text-sm transition-all',
              currentIndex === 0
                ? 'cursor-not-allowed opacity-30 text-muted'
                : 'text-muted hover:border-gold/40 hover:text-[#F5F5F5]',
            )}
          >
            ← Back
          </button>

          {!isLast ? (
            <button
              type="button"
              onClick={handleNext}
              className="rounded-lg bg-gold px-6 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-all hover:bg-gold-light active:scale-95"
            >
              Continue →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={clsx(
                'rounded-lg px-6 py-2.5 text-sm font-semibold transition-all',
                isSubmitting
                  ? 'cursor-not-allowed bg-gold/50 text-[#0A0A0A]/50'
                  : 'bg-gold text-[#0A0A0A] hover:bg-gold-light active:scale-95',
              )}
            >
              {isSubmitting ? 'Submitting…' : 'Submit & Get Started →'}
            </button>
          )}
        </div>

        {submitError && (
          <p className="mt-4 text-center text-sm text-red-400">{submitError}</p>
        )}
      </div>
    </div>
  )
}
