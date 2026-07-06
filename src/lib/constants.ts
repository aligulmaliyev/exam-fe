// ── Grade thresholds (Əla ≥ 85, Yaxşı ≥ 70, Kafi ≥ 50, Qeyri-kafi < 50) ──
export const GRADE_EXCELLENT = 85
export const GRADE_GOOD = 70
export const GRADE_PASSING = 50

// ── Query cache timings ───────────────────────────────────────────────────────
export const QUERY_STALE_TIME = 1000 * 60 * 5 // 5 min — data is "fresh"
export const QUERY_GC_TIME = 1000 * 60 * 10 // 10 min — keep in cache

// ── localStorage keys ─────────────────────────────────────────────────────────
export const STORAGE_KEY_AUTH = "exam-admin-auth"

// ── Participant grade options (1-11, Azerbaijani school system) ──────────────
export const GRADE_OPTIONS = Array.from({ length: 11 }, (_, i) => {
  const grade = String(i + 1)
  return { value: grade, label: `${grade}-ci sinif` }
})
