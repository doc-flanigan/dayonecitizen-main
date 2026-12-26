// The current LIVE Star Citizen build, in one place. Pages that say "the latest
// update is…" or "in Alpha X the starting amount is…" read it from here instead
// of typing the version in, so a release pass is one edit plus a copy check.
//
// Update it during the release pass, from the official release notes ONLY
// (a later build of the same version may come from the RSI status page).
// Every field mirrors the claims-ledger claim named in `claimId`
// (docs/claims/<claimId>.md), so flip that claim in the same pass.
//
// `ltp` is the notes' "Long Term Persistence" line. /day-one-citizen/next-wipe
// and /de/lohnt-sich-star-citizen describe the live patch as having kept
// progress, so they fail the build when `ltp` is not 'preserved': rewrite
// their copy for that release instead of flipping the flag.

export interface LiveBuild {
  /** Marketing version, e.g. "5.0". */
  version: string
  /** Latest live build, from the release notes or the RSI status page. */
  build: string
  /** Release date, English page style. */
  released: string
  /** Release date, German page style. */
  releasedDe: string
  /** The notes' Long Term Persistence line. */
  ltp: 'preserved' | 'wiped' | 'not stated'
  /** The notes' "Starting aUEC" line. */
  startingAuec: string
  notesUrl: string
  /** Claims-ledger id for "the current live build is…". */
  claimId: string
  /** The patch before it, for "before it, Alpha X … did not wipe" lines. */
  previous: { version: string; released: string; releasedDe: string }
}

export const LIVE_BUILD: LiveBuild = {
  version: '5.0',
  build: '5.0.0-LIVE.13468618',
  released: 'December 18, 2026',
  releasedDe: '18. Dezember 2026',
  ltp: 'preserved',
  startingAuec: '20,000',
  notesUrl: 'https://robertsspaceindustries.com/en/comm-link/Patch-Notes/21486-Star-Citizen-Alpha-50',
  claimId: 'current-alpha-version-5-0-0',
  previous: { version: '4.10.3', released: 'November 12, 2026', releasedDe: '12. November 2026' },
}

/** Call at module level on pages whose copy assumes the live patch kept progress. */
export function requireLtpPreserved(page: string): void {
  if (LIVE_BUILD.ltp !== 'preserved') {
    throw new Error(
      `${page}: LIVE_BUILD.ltp is "${LIVE_BUILD.ltp}", but this page's copy says the live patch kept Long Term Persistence. Rewrite the copy for Alpha ${LIVE_BUILD.version}.`,
    )
  }
}
