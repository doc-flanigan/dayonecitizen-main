import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { DAY_ONE_STEPS } from '@/data/day-one-steps'
import { GUIDE_VERIFICATION } from '@/data/guide-verification'
import { pageModified } from '@/lib/page-dates'

// Only pages with a real, known date carry <lastmod>. Stamping every URL with
// the build time told Google all pages changed on every deploy, which teaches
// it to ignore lastmod for the whole site. Sources, in order:
//   1. page-dates.generated.json — the page file's last git commit
//      (scripts/gen-page-dates.mjs; only pages that emit Article JSON-LD).
//   2. GUIDE_VERIFICATION.checkedOn for the Day One guide pages, when that
//      review date is later than the git date.
// A route with neither gets no <lastmod> at all.
const VERIFIED_ROUTES = new Set([
  '/day-one-citizen',
  ...DAY_ONE_STEPS.map((s) => `/day-one-citizen/${s.slug}`),
])

function lastModifiedFor(route: string): { lastModified?: string } {
  const git = pageModified(route)?.slice(0, 10)
  const checked = VERIFIED_ROUTES.has(route) ? GUIDE_VERIFICATION.checkedOn.slice(0, 10) : undefined
  const latest = [git, checked].filter((d): d is string => Boolean(d)).sort().pop()
  return latest ? { lastModified: latest } : {}
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { url: '/', changeFrequency: 'weekly', priority: 1.0 },
    { url: '/day-one-citizen', changeFrequency: 'monthly', priority: 0.95 },
    { url: '/glossary', changeFrequency: 'weekly', priority: 0.9 },
    { url: '/quick-reference', changeFrequency: 'monthly', priority: 0.85 },
    { url: '/about', changeFrequency: 'monthly', priority: 0.95 },
    { url: '/free-fly-events', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/referral-code', changeFrequency: 'monthly', priority: 0.85 },
    { url: '/referral-code/not-working', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/beyond-the-basics', changeFrequency: 'monthly', priority: 0.85 },
    { url: '/beyond-the-basics/adding-friends', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/beyond-the-basics/food-drink-survival', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/beyond-the-basics/party-management', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/beyond-the-basics/ccu-chains', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/beyond-the-basics/shops-directory', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/beyond-the-basics/ship-equipment', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/beyond-the-basics/inventory-management', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/beyond-the-basics/redeem-codes', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/beyond-the-basics/quantum-travel', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/tools', changeFrequency: 'monthly', priority: 0.7 },
    { url: '/fact-check', changeFrequency: 'weekly', priority: 0.9 },
    { url: '/report-a-bug', changeFrequency: 'monthly', priority: 0.9 },
    { url: '/report-a-bug/gathering-evidence', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/report-a-bug/searching-the-council', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/report-a-bug/filing-a-report', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/report-a-bug/after-you-file', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/is-star-citizen-on-steam', changeFrequency: 'monthly', priority: 0.85 },
    { url: '/day-one-citizen/ships-real-money', changeFrequency: 'monthly', priority: 0.85 },
    { url: '/day-one-citizen/first-ship', changeFrequency: 'monthly', priority: 0.85 },
    { url: '/day-one-citizen/next-wipe', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/day-one-citizen/worth-buying', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/system-specs', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/buying-the-game', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/pledge-vs-purchase', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/starter-package', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/install', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/rsi-launcher', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/first-launch', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/first-day', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/getting-around', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/day-one-citizen/first-flight', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/de/star-citizen-kaufen', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/de/lohnt-sich-star-citizen', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/de/starterpaket', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/de/star-citizen-auf-steam', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/de/echtgeld-schiffe', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/de/auf-deutsch', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/de/referral-code', changeFrequency: 'monthly', priority: 0.85 },
  ] as const

  return routes.map((r) => ({
    url: `${SITE.url}${r.url}`,
    ...lastModifiedFor(r.url),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
}
