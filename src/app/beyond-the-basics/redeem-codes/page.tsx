import { pageDates } from '@/lib/page-dates'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/components/Link'
import { ArrowLeft } from 'lucide-react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import PageSources from '@/components/PageSources'
import CTAButton from '@/components/CTAButton'
import SourceLink from '@/components/SourceLink'
import Term from '@/components/Term'
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd'
import RelatedGuides from '@/components/RelatedGuides'
import { SITE, PERSON_ID, ORG_ID } from '@/lib/site'

// This page owns coupon, promo, discount and redeem-code searches.
// /referral-code owns referral-code searches: keep the referral code itself and
// its how-to and troubleshooting answers there, and only link to it from here.
// `absolute` skips the " | dayonecitizen.com" template.
const TITLE = 'Star Citizen Coupon, Promo & Redeem Codes (2026): What Works'
const DESCRIPTION =
  'We know of no official Star Citizen coupon or discount code in 2026. See which gift and promo codes are real, where to redeem them, and how to spot fakes.'

const GIFTING_FAQ =
  'https://support.robertsspaceindustries.com/hc/en-us/articles/115013325608-Gifting-FAQs'
const GIFTING_CHANGE =
  'https://robertsspaceindustries.com/spectrum/community/SC/forum/1/thread/updates-to-pledge-gifting-faq/9195468'
const REFERRAL_FAQ =
  'https://support.robertsspaceindustries.com/hc/en-us/articles/115013102847-Referral-Program-FAQ'
const HARDWARE_CODES =
  'https://support.robertsspaceindustries.com/hc/en-us/articles/42678242845591-Deprecation-of-Hardware-Promotional-Codes'
const PIRATE_WEEK =
  'https://robertsspaceindustries.com/en/comm-link/transmission/21285-Pirate-Week-2026'
const SUBSCRIBER_COUPONS =
  'https://support.robertsspaceindustries.com/hc/en-us/articles/115013374428-Subscriber-Discount-Coupons'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/beyond-the-basics/redeem-codes' },
  openGraph: {
    type: 'article',
    siteName: SITE.name,
    images: ['/images/brand/og-image.png'],
    title: TITLE,
    description: DESCRIPTION,
    url: '/beyond-the-basics/redeem-codes',
  },
}

// Article structured data so this page's own content, not just its FAQ, is
// recognized as an article.
const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE,
  description: DESCRIPTION,
  author: { '@type': 'Person', '@id': PERSON_ID, name: SITE.author, url: `${SITE.url}/about` },
  publisher: { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: SITE.url },
  mainEntityOfPage: `${SITE.url}/beyond-the-basics/redeem-codes`,
  ...pageDates('/beyond-the-basics/redeem-codes'),
}

// One source for the visible FAQ and the FAQPage JSON-LD, so they always match.
// `a` is the plain-text answer; `node` (optional) is the same answer with links.
type FaqItem = { q: string; a: string; node?: ReactNode }

const link = 'text-gold underline-offset-4 hover:underline'

const FAQ: FaqItem[] = [
  {
    q: 'Is there a Star Citizen coupon code for 2026?',
    a: "We know of no public one. RSI's referral program pages describe a signup bonus, not a coupon or a percent-off code. RSI does give one-time discount coupons to accounts that keep a paid subscription long enough, and those coupons stay on that account. Treat any coupon site that promises money off as unconfirmed.",
    node: (
      <>
        We know of no public one. RSI&rsquo;s referral program pages describe a
        signup bonus, not a coupon or a percent-off code.{' '}
        <SourceLink href={REFERRAL_FAQ}>Official RSI support article</SourceLink>{' '}
        RSI does give one-time discount coupons to accounts that keep a paid
        subscription long enough, and those coupons stay on that account.{' '}
        <SourceLink href={SUBSCRIBER_COUPONS}>
          Official RSI support article
        </SourceLink>{' '}
        Treat any coupon site that promises money off as unconfirmed.
      </>
    ),
  },
  {
    q: 'Where do I enter a Star Citizen redeem code or promo code?',
    a: 'Sign in on the RSI website, not inside the game. Open your account settings and choose Apply a Promotional Code. For a gift, follow the instructions in the email RSI sent you.',
  },
  {
    q: 'Do free aUEC codes work?',
    a: 'No. We know of no code that adds aUEC, the money you earn while playing. You earn it by flying missions, hauling cargo or selling salvage.',
    node: (
      <>
        No. We know of no code that adds <Term name="aUEC">aUEC</Term>, the money
        you earn while playing. You earn it by flying missions, hauling cargo or
        selling salvage.
      </>
    ),
  },
  {
    q: 'Are there Star Citizen codes for free ships?',
    a: 'We know of none you can use today. Some older computer parts came with a ship code. RSI has ended those offers and no longer honors unclaimed or expired codes from them.',
    node: (
      <>
        We know of none you can use today. Some older computer parts came with a
        ship code. RSI has ended those offers and no longer honors unclaimed or
        expired codes from them.{' '}
        <SourceLink href={HARDWARE_CODES}>Official RSI support article</SourceLink>
      </>
    ),
  },
  {
    q: 'Is a referral code the same as a coupon or redeem code?',
    a: 'No. A referral code adds bonus in-game money to a new account. It does not lower the price of anything. Our Star Citizen referral code page covers it.',
    node: (
      <>
        No. A referral code adds bonus in-game money to a new account. It does not
        lower the price of anything. Our{' '}
        <Link href="/referral-code" className={link}>
          Star Citizen referral code page
        </Link>{' '}
        covers it.
      </>
    ),
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function RedeemCodesPage() {
  return (
    <>
      <NavBar />
      <main className="bg-navy min-h-screen">
        <BreadcrumbsJsonLd items={[
          { name: 'Home', url: '/' },
          { name: 'Beyond the Basics', url: '/beyond-the-basics' },
          { name: 'Redeem Codes', url: '/beyond-the-basics/redeem-codes' },
        ]} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        {/* Hero */}
        <header className="border-b border-white/5 bg-gradient-to-b from-navy to-navyLight/40 pb-12 pt-32 sm:pt-40">
          <div className="container-narrow">
            <Link
              href="/beyond-the-basics"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted hover:text-gold"
            >
              <ArrowLeft size={12} aria-hidden /> Beyond the Basics
            </Link>
            <h1 className="heading-display mt-2 text-3xl sm:text-5xl">
              Star Citizen Coupon, Promo and Redeem Codes (2026)
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-starwhite/85">
              <strong className="text-starwhite">
                We know of no official Star Citizen coupon or discount code in 2026.
              </strong>{' '}
              Two kinds of redeem code are real: gift codes for something a person
              bought you, and occasional event promo codes. You redeem both on the{' '}
              <Term name="RSI">RSI</Term> website, the game&rsquo;s official site.
              Be wary of lists offering free ships or money.
            </p>
            <p className="mt-3 max-w-2xl text-base text-muted">
              Creating a new account? The code you enter at signup is a different
              thing. See the{' '}
              <Link href="/referral-code" className={link}>
                Star Citizen referral code page
              </Link>
              .
            </p>
          </div>
        </header>

        {/* Content */}
        <section className="py-14">
          <div className="container-wide px-4 max-w-3xl">

            <h2 className="font-display text-2xl font-bold text-gold mb-4">
              Which Star Citizen codes are real?
            </h2>
            <div className="mb-10 overflow-x-auto">
              <table className="w-full text-left text-sm text-starwhite/80">
                <thead className="border-b border-white/10 text-starwhite">
                  <tr>
                    <th scope="col" className="py-3 pr-4">Type of code</th>
                    <th scope="col" className="py-3 pr-4">Is it real?</th>
                    <th scope="col" className="py-3">What to do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 align-top">
                  <tr>
                    <th scope="row" className="py-3 pr-4 font-semibold text-starwhite">Coupon or discount code</th>
                    <td className="py-3 pr-4">No public code we know of</td>
                    <td className="py-3">Check the RSI store for a sale, or see subscriber coupons below</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 font-semibold text-starwhite">Gift code</th>
                    <td className="py-3 pr-4">Yes</td>
                    <td className="py-3">Follow the email RSI sends you</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 font-semibold text-starwhite">Event promo code</th>
                    <td className="py-3 pr-4">Yes, but occasional</td>
                    <td className="py-3">Enter it in your RSI account settings</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 font-semibold text-starwhite">Free ship or free money code</th>
                    <td className="py-3 pr-4">None we know of</td>
                    <td className="py-3">Skip it</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="font-display text-2xl font-bold text-gold mt-10 mb-4">
              Are there RSI coupon codes or discount codes?
            </h2>
            <p className="text-starwhite/80 mb-4 leading-relaxed">
              Not that we can confirm. RSI&rsquo;s referral program pages describe
              one signup bonus and no money-off code.{' '}
              <SourceLink href={REFERRAL_FAQ}>Official RSI support article</SourceLink>{' '}
              Coupon sites often list Star Citizen discount codes anyway. We have
              found no official source for them.
            </p>
            <p className="text-starwhite/80 mb-4 leading-relaxed">
              There are two honest ways for anyone to spend less, and neither
              needs a coupon:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-starwhite/80">
              <li>
                <strong className="text-starwhite">Wait for a sale.</strong> The{' '}
                <Term name="Game Package">game package</Term>, the purchase you need
                to play, is sometimes discounted. Our{' '}
                <Link href="/day-one-citizen/starter-package#sale" className={link}>
                  starter package guide
                </Link>{' '}
                explains the sales.
              </li>
              <li>
                <strong className="text-starwhite">Try the game free first.</strong>{' '}
                During a <Term name="Free Fly">Free Fly</Term> event, a free RSI
                account is enough to play. Check our{' '}
                <Link href="/free-fly-events" className={link}>
                  Free Fly events page
                </Link>{' '}
                or{' '}
                <a
                  href="https://freeflyevent.com/next-free-fly"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  the next Free Fly date
                </a>
                .
              </li>
            </ul>

            <h2 className="font-display text-2xl font-bold text-gold mt-10 mb-4">
              Subscriber discount coupons
            </h2>
            <p className="text-starwhite/80 mb-4 leading-relaxed">
              RSI does use the word coupon for one thing: a subscriber discount
              coupon. It is a one-time coupon given to an account that has kept
              one paid RSI subscription plan for a set time.{' '}
              <SourceLink href={SUBSCRIBER_COUPONS}>
                Official RSI support article
              </SourceLink>
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-starwhite/80">
              <li>
                Centurion subscribers get ten percent off, up to a maximum of
                fifty dollars, after each twelve months of subscription time.
              </li>
              <li>
                Imperator subscribers get twenty percent off, up to a maximum of
                one hundred dollars, after each six months of subscription time.
              </li>
            </ul>
            <p className="text-starwhite/80 mb-4 leading-relaxed">
              The coupon belongs to the account that earned it. It is not a
              public code that anyone can copy. To use it, add items to your
              cart, then enter the coupon under Add a coupon before you start
              entering payment details.{' '}
              <SourceLink href={SUBSCRIBER_COUPONS}>
                Official RSI support article
              </SourceLink>
            </p>
            <p className="text-starwhite/80 mb-8 leading-relaxed">
              Subscriber coupons cannot be used on merchandise, event tickets,
              subscriptions, add-ons, or ship modules. A coupon does not stack
              with a store sale, and only one coupon applies to an order.
            </p>

            <h2 className="font-display text-2xl font-bold text-gold mt-10 mb-4">
              How to redeem a Star Citizen promo code
            </h2>
            <p className="text-starwhite/80 mb-4 leading-relaxed">
              <Term name="CIG">CIG</Term>, the company making the game, occasionally
              gives out promo codes around an event. You enter them on the RSI
              website, not inside the game.
            </p>
            <ol className="list-decimal pl-6 mb-4 space-y-2 text-starwhite/80">
              <li>Sign in to your account on the RSI website.</li>
              <li>
                Open your account <strong className="text-starwhite">Settings</strong>.
              </li>
              <li>
                Choose{' '}
                <strong className="text-starwhite">Apply a Promotional Code</strong>{' '}
                and enter the code.
              </li>
            </ol>
            <p className="text-starwhite/80 mb-8 leading-relaxed">
              Not every event has a code. Pirate Week, a pirate-themed event in
              September 2026, was announced without one.{' '}
              <SourceLink href={PIRATE_WEEK}>Official RSI blog post</SourceLink>{' '}
              Check the official RSI blog before you trust a code from anywhere else.
            </p>

            <h2 className="font-display text-2xl font-bold text-gold mt-10 mb-4">
              How Star Citizen gift codes work
            </h2>
            <p className="text-starwhite/80 mb-4 leading-relaxed">
              Players can buy game packages and ships as gifts.{' '}
              <SourceLink href={GIFTING_FAQ}>Official RSI support article</SourceLink>{' '}
              RSI emails you the gift code, and you add the gift to your own RSI
              account.
            </p>
            <p className="text-starwhite/80 mb-8 leading-relaxed">
              The rules changed on October 30, 2026. The buyer must now choose{' '}
              <strong className="text-starwhite">Buying as a gift?</strong> at
              checkout, and cannot use that <Term name="Pledge">pledge</Term>{' '}
              themselves. Gift codes made before the change still count.{' '}
              <SourceLink href={GIFTING_CHANGE}>Official forum post</SourceLink>
            </p>

            <h2 className="font-display text-2xl font-bold text-gold mt-10 mb-4">
              How to spot a fake code list
            </h2>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-starwhite/80">
              <li>It promises free ships or millions in game money.</li>
              <li>It lists random letters and numbers with no link to an RSI post.</li>
              <li>
                It calls a referral code a coupon. A referral code does not lower
                any price.
              </li>
              <li>
                It asks for your RSI password. Only sign in on
                robertsspaceindustries.com.
              </li>
            </ul>

            {/* FAQ */}
            <h2 className="font-display text-2xl font-bold text-gold mt-10 mb-4">
              Frequently asked questions
            </h2>
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3 className="font-display text-lg font-bold text-starwhite mt-8 mb-3">
                  {f.q}
                </h3>
                <p className="text-starwhite/80 mb-6 leading-relaxed">{f.node ?? f.a}</p>
              </div>
            ))}

            {/* Navigation */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/free-fly-events"
                  className="text-gold hover:underline text-sm"
                >
                  Related: Free Fly Events &rarr;
                </Link>
                <Link
                  href="/beyond-the-basics"
                  className="text-muted hover:text-starwhite text-sm transition-colors"
                >
                  &larr; All guides
                </Link>
              </div>
            </div>
          </div>
        </section>

        <RelatedGuides current="redeem-codes" />

        {/* CTA */}
        <section className="py-14 bg-navyLight border-t border-white/5">
          <div className="container-wide px-4 text-center">
            <p className="text-muted mb-6 max-w-md mx-auto">
              New here? A referral code is not a coupon, but it does add
              50,000 <Term name="UEC">UEC</Term>, the in-game money, to a new
              account.
            </p>
            <CTAButton
              href="/referral-code"
              trackingLabel="beyond-basics-redeem-codes-bottom"
              size="lg"
            >
              Get the referral code
            </CTAButton>
          </div>
        </section>
      </main>
      <PageSources route="/beyond-the-basics/redeem-codes" />
      <Footer />
    </>
  )
}
