import ChunkLoadNoThrowPlugin from './chunk-load-no-throw.mjs'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Retry, then wait (never throw) on a failed JS chunk, so a resource that
  // Google's renderer skips can't blank the page. See chunk-load-no-throw.mjs.
  webpack(config, { isServer, webpack }) {
    if (!isServer) config.plugins.push(new ChunkLoadNoThrowPlugin(webpack))
    return config
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // /referral-code/not-working folded into /referral-code as its
      // "Code not working?" FAQ section (SEO desk, 2026-12-02): one page owns
      // the referral query, so the troubleshooting page no longer splits it.
      {
        source: '/referral-code/not-working',
        destination: '/referral-code#not-working',
        permanent: true,
      },
      // Free Fly calendar feed moved to its owner site (2026-10-02 ownership
      // call: freeflyevent.com owns Free Fly dates). Existing subscribers
      // follow the 301 to the single feed built from freeflyevent's event list.
      {
        source: '/api/calendar/free-fly',
        destination: 'https://freeflyevent.com/free-fly.ics',
        permanent: true,
      },
      // Misspelled section slug that Google picked up from a bad link
      // ("dayone-citizen" for "day-one-citizen"); it 404ed (GSC, 2026-10-15).
      {
        source: '/dayone-citizen/:path*',
        destination: '/day-one-citizen/:path*',
        permanent: true,
      },
      // Short path for the starter package guide lives under /day-one-citizen
      // (pre-IAE survey 2026-11-05); 308 so shared short links land correctly.
      {
        source: '/starter-package',
        destination: '/day-one-citizen/starter-package',
        permanent: true,
      },
      // Old-brand domains -> new-brand domain, path-preserving (1:1).
      // This sends every backlink and Google ranking signal from the
      // o7citizen.com era to dayonecitizen.com, regardless of which path
      // someone bookmarked. Keep these in place permanently.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'o7citizen.com' }],
        destination: 'https://dayonecitizen.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.o7citizen.com' }],
        destination: 'https://dayonecitizen.com/:path*',
        permanent: true,
      },
      // Older typo / alternate-TLD domains also funnel into the new brand.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'o7citizens.com' }],
        destination: 'https://dayonecitizen.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.o7citizens.com' }],
        destination: 'https://dayonecitizen.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'o7citizen.gg' }],
        destination: 'https://dayonecitizen.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.dayonecitizen.com' }],
        destination: 'https://dayonecitizen.com/:path*',
        permanent: true,
      },
      // Retired routes — keep these so old email links and search-engine
      // results don't 404 while we lean the site toward Day One Citizen.
      // Both 308 to the homepage; visitors land on a useful page.
      { source: '/weekly-update', destination: '/', permanent: true },
      { source: '/weekly-update/:path*', destination: '/', permanent: true },
      // Short, brandable Discord link for videos, shorts and narration (Doc 2026-11-12).
      // Temporary (307), not permanent, so the invite can be swapped here without
      // browsers caching the old target.
      { source: '/discord', destination: 'https://discord.gg/MpAUJs9xet', permanent: false },
      { source: '/discord/', destination: 'https://discord.gg/MpAUJs9xet', permanent: false },
      // /o7-meaning is now /about. 301 passes SEO equity to the new URL.
      { source: '/o7-meaning', destination: '/about', permanent: true },
      { source: '/o7-meaning/', destination: '/about', permanent: true },
    ]
  },
}

export default nextConfig
