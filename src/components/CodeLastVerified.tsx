import { VERIFIED_DISPLAY, VERIFIED_ON } from '@/data/verification'

const DE_MONTHS = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
] as const

function formatDateDe(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d}. ${DE_MONTHS[(m ?? 1) - 1]} ${y}`
}

/**
 * "Code last verified: <date> · Checked daily" — shown next to the referral
 * code. The date comes from src/data/verification.ts, the network's single
 * source (other sites read it from /api/referral-verified). Wording matches
 * the Google Ads callout "Code Checked Daily".
 */
export default function CodeLastVerified({
  lang = 'en',
  className = 'text-xs text-muted',
}: {
  lang?: 'en' | 'de'
  className?: string
}) {
  return (
    <p className={className}>
      {lang === 'de'
        ? `Code zuletzt geprüft: ${formatDateDe(VERIFIED_ON)} · Täglich geprüft`
        : `Code last verified: ${VERIFIED_DISPLAY} · Checked daily`}
    </p>
  )
}
