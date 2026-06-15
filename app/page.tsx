import Link from 'next/link'

export default function WelcomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="text-xs font-medium text-gold tracking-wide uppercase">You&apos;re In</span>
        </div>

        {/* Headline */}
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-[#F5F5F5] leading-tight">
          Welcome to the<br />
          <span className="text-gold">Legacy Labs Inner Circle.</span>
        </h1>

        <p className="mb-8 text-base text-muted leading-relaxed">
          You&apos;re in — and this is your first real step as an AI Operator.
        </p>

        {/* Description card */}
        <div className="mb-10 rounded-xl border border-card-border bg-card p-6 text-left space-y-3">
          <p className="text-sm text-muted leading-relaxed">
            Before your first coaching call, we need to understand exactly where you&apos;re starting
            from, where you&apos;re going, and what&apos;s been in the way.
          </p>
          <p className="text-sm text-muted leading-relaxed">
            The more honest and specific you are here, the more we can tailor your game plan — and
            the faster you land your first or next high-ticket AI client.
          </p>
          <p className="text-sm font-medium text-[#F5F5F5]">
            This takes about 12–15 minutes. Don&apos;t rush it.
          </p>
        </div>

        {/* Stats row */}
        <div className="mb-10 flex justify-center gap-8">
          {[
            { label: '10 Sections', sub: 'of questions' },
            { label: '~15 min', sub: 'to complete' },
            { label: 'Auto-saved', sub: 'as you go' },
          ].map(({ label, sub }) => (
            <div key={label} className="text-center">
              <div className="text-lg font-semibold text-[#F5F5F5]">{label}</div>
              <div className="text-xs text-subtle">{sub}</div>
            </div>
          ))}
        </div>

        <Link
          href="/form"
          className="inline-block rounded-lg bg-gold px-8 py-3.5 text-sm font-bold text-[#0A0A0A] transition-all hover:bg-gold-light active:scale-95"
        >
          Let&apos;s Build →
        </Link>

        <p className="mt-5 text-xs text-subtle">
          Your answers are saved automatically as you go — you can resume if you close the tab.
        </p>
      </div>
    </main>
  )
}
