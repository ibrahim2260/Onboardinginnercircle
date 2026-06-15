import { NextRequest, NextResponse } from 'next/server'
import { appendRow } from '@/lib/sheets'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const now = new Date().toISOString()

    await appendRow('Partial Leads', [
      now,
      body.Q1_full_name ?? '',
      body.Q3_email ?? '',
      body.Q4_phone ?? '',
      body.Q5_timezone ?? '',
    ])

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[capture]', err)
    // Capture failures are non-blocking — don't fail the user's flow
    return NextResponse.json({ ok: false }, { status: 200 })
  }
}
