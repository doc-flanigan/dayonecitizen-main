import { VERIFIED_DISPLAY, VERIFIED_MONTH, VERIFIED_ON } from '@/data/verification'

// Network-wide "Code last verified" date. starcitizenhelp.com,
// freeflyevent.com, iheldtheline.com and bestspacesim.com read this (server
// side, hourly revalidate) so the date is updated in ONE place:
// src/data/verification.ts here, bumped by `npm run verify-referral -- --attest`.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(
    {
      code: 'STAR-GCQJ-N6NC',
      verifiedOn: VERIFIED_ON,
      display: VERIFIED_DISPLAY,
      month: VERIFIED_MONTH,
      cadence: 'daily',
    },
    { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' } },
  )
}
