import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Instrument_Sans, Space_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { SITE, PERSON_ID, ORG_ID, WEBSITE_ID } from '@/lib/site'
import FreeFlyStatusProvider from '@/components/FreeFlyStatusProvider'
import OutboundLinkTracker from '@/components/OutboundLinkTracker'
import Script from 'next/script'
import { CONSENT_DEFAULTS_SCRIPT, GOOGLE_ADS_ID } from '@/lib/google-ads'
import { getFreeFlyStatus } from '@/data/next-free-fly'
import './globals.css'

// Every page shows the Free Fly banner, and its server HTML depends on the clock.
// Segment `revalidate` resolves to the lowest value across layout and page, so
// this caps staleness at one hour for every route that does not set a shorter one.
export const revalidate = 3600

// Typography system — "flight manual for an adventure":
//  - Instrument Sans: friendly, crisp body copy for long tutorial reading
//  - Bricolage Grotesque: characterful display face for headings
//  - Space Mono: retro-NASA mono for step numbers, eyebrows, and codes
const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  weight: ['400', '700'],
})

export const viewport: Viewport = {
  themeColor: '#070b16',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      'Star Citizen New Player Guide — Plain English, No Jargon',
    template: '%s | Day One Citizen',
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.author }],
  creator: SITE.author,
  publisher: SITE.author,
  keywords: [
    'Star Citizen',
    'Star Citizen for beginners',
    'Star Citizen beginner guide',
    'Star Citizen new player guide',
    'Day One Citizen',
    'is Star Citizen worth buying',
    'Star Citizen system requirements',
    'how to buy Star Citizen',
    'Star Citizen starter ship',
    'Star Citizen First Flight Pack',
    'how to install Star Citizen',
    'RSI Launcher',
    'Star Citizen PTU',
    'Star Citizen keybinds',
    'Star Citizen controls',
    'Star Citizen quantum travel',
    'Star Citizen first flight',
    'Star Citizen referral code',
    'Star Citizen free fly event',
    'how to start Star Citizen',
    'Star Citizen glossary',
    'UEC',
    "the 'Verse",
  ],
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/images/brand/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/brand/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/images/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/images/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    url: SITE.url,
    title:
      'Star Citizen New Player Guide — Plain English, No Jargon',
    description: SITE.description,
    images: [
      {
        url: '/images/brand/og-image.png',
        width: 1200,
        height: 630,
        alt: 'dayonecitizen.com — Star Citizen for brand-new players.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'dayonecitizen.com — Star Citizen, plain and simple.',
    description: SITE.description,
    images: ['/images/brand/twitter-card.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'gaming',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: 'dayonecitizen.com',
    url: SITE.url,
    logo: `${SITE.url}/images/brand/logo-mark.png`,
    sameAs: [SITE.rsiOrgUrl, SITE.discordInvite],
    founder: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE.author,
      url: `${SITE.url}/about`,
    },
    description: SITE.description,
  }

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE.name,
    alternateName: 'dayonecitizen.com',
    url: SITE.url,
    publisher: { '@id': ORG_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.url}/glossary?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${bricolage.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-navy text-starwhite antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{(function(){if(sessionStorage.getItem('lref'))return;var v,qs=new URLSearchParams(location.search),u=qs.get('utm_source')||qs.get('ref');if(u){v='param:'+u;var uc=qs.get('utm_content');if(uc){v+='~'+uc.slice(0,60);}}else if(document.referrer){var rh=document.referrer.split('://')[1]||document.referrer;rh=rh.split('/')[0];if(rh.indexOf('www.')===0){rh=rh.slice(4);}var lh=location.host;if(lh.indexOf('www.')===0){lh=lh.slice(4);}v=(rh&&rh!==lh)?document.referrer.slice(0,300):'direct';}else{v='direct';}sessionStorage.setItem('lref',v);})();}catch(e){}",
          }}
        />
        <FreeFlyStatusProvider active={getFreeFlyStatus() === 'active'}>
          {children}
        </FreeFlyStatusProvider>
        <Analytics />
        <SpeedInsights />
        <OutboundLinkTracker />
        {/* Google tag (Google Ads), loaded once. Consent Mode v2 defaults run
            first: denied in the EU/EEA/UK/CH, granted elsewhere. */}
        <Script id="google-consent-defaults" strategy="beforeInteractive">
          {CONSENT_DEFAULTS_SCRIPT}
        </Script>
        <Script
          id="google-tag"
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-tag-config" strategy="afterInteractive">
          {`gtag('js', new Date()); gtag('config', '${GOOGLE_ADS_ID}', { allow_ad_personalization_signals: false });`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  )
}
