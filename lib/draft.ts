const DRAFT_KEY = 'ic_onboarding_draft'

export function saveDraft(data: Record<string, unknown>) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data))
  } catch {
    // storage full or blocked — silently ignore
  }
}

export function loadDraft(): Record<string, unknown> | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(DRAFT_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function clearDraft() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(DRAFT_KEY)
}
