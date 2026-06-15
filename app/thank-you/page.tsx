import Link from 'next/link'

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-xl text-center">
        {/* Icon */}
        <div className="mb-8 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
            <svg className="h-7 w-7 text-gold" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Headline */}
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-[#F5F5F5]">
          You&apos;re officially onboarded.
        </h1>
        <p className="mb-10 text-base text-muted leading-relaxed">
          We&apos;ll review your answers before your first call and build your custom game plan around them.
        </p>

        {/* Next steps */}
        <div className="mb-10 rounded-xl border border-card-border bg-card p-6 text-left">
          <h2 className="mb-4 text-sm font-semibold text-[#F5F5F5] uppercase tracking-wide">
            What happens now
          </h2>
          <ol className="space-y-4">
            {[
              "We'll review your answers before your first call and build your custom game plan around them.",
              "Make sure you've joined the community and introduced yourself.",
              "Block your first live call — that's where your niche and offer get locked in.",
            ].map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/10 text-xs font-semibold text-gold">
                  {i + 1}
                </span>
                <p className="text-sm text-muted leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="mb-6 text-sm font-medium text-[#F5F5F5]">
          The fastest movers get the fastest results.
        </p>
        <p className="text-sm text-gold font-semibold">See you on the inside. 🔥</p>

        <div className="mt-10 border-t border-card-border pt-8">
          <Link
            href="/"
            className="text-xs text-subtle hover:text-muted transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}
