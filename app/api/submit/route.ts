import { NextRequest, NextResponse } from 'next/server'
import { appendRow } from '@/lib/sheets'
import { ALL_FIELD_IDS } from '@/config/questions'

function computeFlags(body: Record<string, unknown>) {
  const flagLowCapacity = body.Q30_hours_per_week === 'Under 5'
  const goesQuietOptions = ['Go quiet and push through alone', 'Tend to stall out']
  const flagGoesQuiet = goesQuietOptions.includes(body.Q32_when_stuck as string)
  const servicesInterest = body.Q18_services_interest as string[] | undefined
  const flagNeedsNiche = Array.isArray(servicesInterest)
    ? servicesInterest.includes('Not sure yet — help me pick')
    : body.Q18_services_interest === 'Not sure yet — help me pick'

  return { flagLowCapacity, flagGoesQuiet, flagNeedsNiche }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Record<string, unknown>
    const now = new Date().toISOString()

    // Flatten all 47 field values in declared order
    const fieldValues = ALL_FIELD_IDS.map((id) => {
      const val = body[id]
      if (Array.isArray(val)) return val.join(', ')
      return val != null ? String(val) : ''
    })

    const { flagLowCapacity, flagGoesQuiet, flagNeedsNiche } = computeFlags(body)

    await appendRow('Submissions', [
      now,
      ...fieldValues,
      String(flagLowCapacity),
      String(flagGoesQuiet),
      String(flagNeedsNiche),
    ])

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[submit]', err)
    return NextResponse.json({ error: 'Failed to save your submission. Please try again.' }, { status: 500 })
  }
}
