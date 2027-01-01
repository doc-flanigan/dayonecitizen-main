// Single source of truth for the /referral-code "Verified working" stamp
// and the dated verification log. Updated by scripts/verify-referral.mjs in
// the portfolio root (`npm run verify-referral -- --attest` after Doc's daily
// check), or by scripts/record-referral-check.mjs via the "referral check"
// GitHub workflow — avoid hand-editing dates. That workflow also opens a
// reminder issue when VERIFIED_ON goes stale.
//
// NETWORK-WIDE SOURCE: dayonecitizen.com/api/referral-verified serves these
// values, and starcitizenhelp / freeflyevent / iheldtheline / bestspacesim
// read them hourly for their "Code last verified" line. Update only here.

export const VERIFIED_ON = '2027-01-01'

// Derived from VERIFIED_ON so the verified date is set in exactly one place
// (the page title's "(Month Year)", the visible lines and the API). It does not
// drive Article JSON-LD dateModified: that follows page content only, from
// lib/page-dates.ts, so a daily check never looks like a content change.
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const
const [VERIFIED_Y, VERIFIED_M, VERIFIED_D] = VERIFIED_ON.split('-').map(Number)
export const VERIFIED_DISPLAY = `${MONTHS[VERIFIED_M - 1]} ${VERIFIED_D}, ${VERIFIED_Y}`
export const VERIFIED_MONTH = `${MONTHS[VERIFIED_M - 1]} ${VERIFIED_Y}`
/** "Dec 2026" — fixed width, for the /referral-code title (keeps it near 60 characters). */
export const VERIFIED_MONTH_SHORT = `${MONTHS[VERIFIED_M - 1].slice(0, 3)} ${VERIFIED_Y}`

/**
 * The day the daily check started (Doc, 2026-12-01). Log entries before this
 * date were spot checks; the page says so, so "checked daily" and the log agree.
 * Every recorded check (verify-referral --attest or the referral check
 * workflow) prepends a log entry, so the log is the full record.
 */
export const DAILY_CHECKS_SINCE_DISPLAY = 'December 1, 2026'

export type VerificationEntry = {
  display: string
  text: string
  source?: { href: string; label: string }
}

export const VERIFICATION_LOG: VerificationEntry[] = [
  // __VERIFY_LOG_INSERT__ (newest first — the verify script prepends here)
  {
    display: 'January 1, 2027',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 31, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 30, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 29, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 28, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 27, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 26, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 25, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 24, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 23, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 22, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 21, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 20, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 19, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 18, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 17, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 16, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 15, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 13, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 12, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 11, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 9, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 8, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 7, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 6, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 5, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 4, 2026',
    text: 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)',
  },
  {
    display: 'December 1, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. The panel showed “You’ve been referred by: Doc Flanigan” and “Referral code successfully applied!” (manual check in a real browser)',
  },
  {
    display: 'November 17, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. The panel showed “You’ve been referred by: Doc Flanigan” and “Referral code successfully applied!” (manual check in a real browser)',
  },
  {
    display: 'November 7, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. The panel showed “You’ve been referred by: Doc Flanigan” and “Referral code successfully applied!” (manual check in a real browser)',
  },
  {
    display: 'October 28, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. RSI accepted it and showed the code as applied. (manual check in a real browser)',
  },
  {
    display: 'September 29, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. RSI accepted it and showed the code as applied. (manual check in a real browser)',
  },
  {
    display: 'July 24, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. The panel showed “You’ve been referred by: Doc Flanigan” and “Referral code successfully applied!” (automated check)',
  },
  {
    display: 'July 21, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. The panel showed “You’ve been referred by: Doc Flanigan” and “Referral code successfully applied!” (manual check in a real browser)',
  },
  {
    display: 'July 12, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. The panel showed “You’ve been referred by: Doc Flanigan” and “Referral code successfully applied!” (automated check)',
  },
  {
    display: 'July 11, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. The panel showed “You’ve been referred by: Doc Flanigan” and “Referral code successfully applied!”',
  },
  {
    display: 'July 7, 2026',
    text: 'Bonus mechanics re-checked: the 50,000 UEC lands on a free account, and only the referrer’s separate reward involves a $40 purchase.',
    source: {
      href: 'https://support.robertsspaceindustries.com/hc/en-us/articles/115013102847-Referral-Program-FAQ',
      label: 'Official RSI Referral Program FAQ',
    },
  },
  {
    display: 'July 3, 2026',
    text: 'The twenty-four-hour grace window for adding a code after signup confirmed.',
    source: {
      href: 'https://robertsspaceindustries.com/en/referral-program',
      label: 'Official RSI Referral Program page',
    },
  },
]
