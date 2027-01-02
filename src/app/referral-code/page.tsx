import { pageDates } from '@/lib/page-dates'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/components/Link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import CTAButton from '@/components/CTAButton'
import CopyCode from '@/components/CopyCode'
import Term from '@/components/Term'
import SourceLink from '@/components/SourceLink'
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd'
import PageSources from '@/components/PageSources'
import TrackedExternalLink from '@/components/TrackedExternalLink'
import ReferralStickyBar from '@/components/ReferralStickyBar'
import { SITE, PERSON_ID, ORG_ID } from '@/lib/site'
import {
  REFERRAL_BONUS,
  REFERRAL_BONUS_HISTORY,
  isReferralBonusActive,
} from '@/data/referral-bonus'
import { NEXT_FREE_FLY, getFreeFlyStatus } from '@/data/next-free-fly'
import {
  VERIFIED_DISPLAY,
  VERIFIED_MONTH_SHORT,
  VERIFICATION_LOG,
  DAILY_CHECKS_SINCE_DISPLAY,
} from '@/data/verification'

// Re-render hourly so the promo section, any expired bonus and the Free Fly
// sentence follow their data (referral-bonus.ts auto-expiry, next-free-fly.ts).
export const revalidate = 3600

const REFERRAL_FAQ =
  'https://support.robertsspaceindustries.com/hc/en-us/articles/115013102847-Referral-Program-FAQ'
// The FAQ article's last edit date as RSI's help centre shows it (checked 2026-12-02).
const REFERRAL_FAQ_EDITED = 'July 27, 2026'
const REFERRAL_PROGRAM = 'https://robertsspaceindustries.com/en/referral-program'
// RSI standalone ship listings say "This pledge does not include access to
// Star Citizen. To play, a GAME PACKAGE is required." (Pulse listing read
// 2026-12-03 in Chrome).
const STANDALONE_SHIP_EXAMPLE =
  'https://robertsspaceindustries.com/en/pledge/Standalone-Ships/Pulse'
// Wording of the live RSI enlist form, read 2026-12-02 in a real browser session.
const SIGNUP_PAGE_READ = 'December 2, 2026'
const SIGNUP_PAGE_QUOTE =
  'Use a Referral Code to earn in-game currency (50,000 UEC) after buying a game package, and support your friend or favorite content creator.'
// RSI's 2025 Referral Program relaunch (50,000 UEC) and its go-live date.
const PROGRAM_RELAUNCH =
  'https://robertsspaceindustries.com/en/comm-link/transmission/20643-Introducing-The-New-Referral-Program'
const PROGRAM_LIVE_POST =
  'https://robertsspaceindustries.com/en/comm-link/transmission/20657-This-Week-In-Star-Citizen'
// "We officially announced that our single-player adventure is launching on
// June 30, 2027". The post asks players to wishlist the game and does not
// mention pre-orders (text read 2026-12-28).
const SQ42_DATE_POST =
  'https://robertsspaceindustries.com/en/comm-link/transmission/21503-This-Week-In-Star-Citizen'

// "(Mon Year)" comes from src/data/verification.ts — VERIFIED_MONTH_SHORT is
// derived from VERIFIED_ON, which the daily check advances after a real check
// on the live RSI page. Nothing here is hard-coded. The short month keeps the
// title at a fixed 62 characters with the 50K UEC amount in it.
const TITLE = `Star Citizen Referral Code STAR-GCQJ-N6NC: +50K UEC (${VERIFIED_MONTH_SHORT})`
const H1 = 'Star Citizen Referral Code: 50,000 UEC Bonus'

export const metadata: Metadata = {
  // Absolute: long enough (or already branded) that the " | Day One Citizen" suffix would push it past 60 characters.
  title: { absolute: TITLE },
  description: `STAR-GCQJ-N6NC gives a new Star Citizen account 50,000 UEC. No purchase needed to claim it; you need a game package to play. Checked daily, last verified ${VERIFIED_DISPLAY}.`,
  alternates: {
    canonical: '/referral-code',
    languages: {
      en: '/referral-code',
      de: '/de/referral-code',
      'x-default': '/referral-code',
    },
  },
  openGraph: {
    images: ['/images/brand/og-image.png'],
    title: TITLE,
    description:
      'The Star Citizen referral code is STAR-GCQJ-N6NC. Enter it when you create your free RSI account to tie a 50,000 UEC bonus to it. No purchase needed to claim it; you need a game package to play.',
    url: '/referral-code',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description:
      'The Star Citizen referral code is STAR-GCQJ-N6NC: 50,000 UEC on a free account, checked daily on the live RSI signup page. A game package is needed to play.',
    images: ['/images/brand/twitter-card.png'],
  },
}

// Article structured data so this page's own content, not just its HowTo/FAQ,
// is recognized as an article.
const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE,
  description:
    'The Star Citizen referral code is STAR-GCQJ-N6NC. Enter it when you create your RSI account to tie a 50,000 UEC bonus to it — step-by-step, with screenshots.',
  author: { '@type': 'Person', '@id': PERSON_ID, name: SITE.author, url: `${SITE.url}/about` },
  publisher: { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: SITE.url },
  mainEntityOfPage: `${SITE.url}/referral-code`,
  // Content date only. The daily code check must not move dateModified.
  ...pageDates('/referral-code'),
}

// HowTo structured data — mirrors the visible walkthrough below so this page
// can earn rich results and AI answer-engine citations for "how to use a
// star citizen referral code".
const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to use a Star Citizen referral code',
  description:
    'Six steps from opening the referral link to launching the game, with the 50,000 UEC bonus tied to your account.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Open the link',
      text: 'Open the referral link. The Star Citizen referral code STAR-GCQJ-N6NC fills in automatically and the page shows "Referral code successfully applied!"',
      image: `${SITE.url}/images/referral/rsi-referral-panel-applied-2026-09.jpg`,
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Fill in your details and enlist',
      text: 'Enter your account name, email, password, and date of birth, accept the Terms of Service, and press Enlist Now. The account name is your public name on RSI, so pick your own — do not type the referral code there. The referral panel should still show the code applied.',
      image: `${SITE.url}/images/referral/rsi-signup-referral-code-field.jpg`,
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Confirm your email',
      text: 'Open the confirmation message RSI sends and verify your email address to activate the account.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Add a game package to your cart',
      text: 'Pick the game package, the Star Citizen First Flight Pack, and press Checkout. Or wait for a Free Fly event, when anyone can play for free.',
      image: `${SITE.url}/images/guides/getting-started-add-to-cart-citizen-starter-pack.jpg`,
    },
    {
      '@type': 'HowToStep',
      position: 5,
      name: 'Check out',
      text: 'Add your billing address and press Proceed to Pay.',
      image: `${SITE.url}/images/referral/rsi-checkout-billing-proceed-to-pay.jpg`,
    },
    {
      '@type': 'HowToStep',
      position: 6,
      name: 'Download the RSI Launcher and play',
      text: 'Install the RSI Launcher, sign in, and launch the game. The 50,000 UEC referral bonus is tied to your account.',
      image: `${SITE.url}/images/launcher/rsi-launcher-home-launch-ready.jpg`,
    },
  ],
}

// FAQ — one source for the visible questions AND the FAQPage JSON-LD, so the
// schema always matches the page. `a` is the plain-text answer used in the
// schema; `node` (optional) is the visible answer with links and citations.
// Two groups: the troubleshooting block (#not-working — the old
// /referral-code/not-working page folded in, Dec 2026) and common questions.
type FaqItem = { q: string; a: string; node?: ReactNode }

const link = 'text-gold underline-offset-4 hover:underline'

const TROUBLESHOOTING_FAQ: FaqItem[] = [
  {
    q: 'Can I add a referral code after creating my account?',
    a: 'Yes, but only within twenty-four hours of creating the account; after that, RSI support cannot add it either. Sign in on the RSI website, click your account icon, and use the box at the bottom of the account summary panel.',
    node: (
      <>
        Yes, but only within twenty-four hours of creating the account; after
        that, RSI support cannot add it either. Sign in on the RSI website, click
        your account icon, and use the box at the bottom of the account summary
        panel.{' '}
        <SourceLink href={REFERRAL_FAQ}>Official RSI Referral Program FAQ</SourceLink>
      </>
    ),
  },
  {
    q: 'Where do I enter a Star Citizen referral code?',
    a: 'In the Referral Code box on the RSI signup page. It sits in its own box, separate from your account details. The referral link on this page fills it in for you, and the box then shows "Referral code successfully applied!" Do not type the code into the Account Name box. That box is your public name.',
  },
  {
    q: 'Is an invite code the same as a referral code?',
    a: 'Yes. "Invite code" is another name players use for a referral code. RSI calls it a referral code. Enter it when you create your account, or within twenty-four hours after. The code on this page is STAR-GCQJ-N6NC.',
    node: (
      <>
        Yes. &ldquo;Invite code&rdquo; is another name players use for a referral
        code. RSI calls it a referral code. Enter it when you create your account,
        or within twenty-four hours after. The code on this page is{' '}
        <strong className="text-starwhite">STAR-GCQJ-N6NC</strong>.{' '}
        <SourceLink href={REFERRAL_FAQ}>Official RSI Referral Program FAQ</SourceLink>
      </>
    ),
  },
  {
    q: 'Why does the signup page say my referral code is invalid?',
    a: 'Check for a typo or a missing dash first. The code is STAR-GCQJ-N6NC. Copy and paste it, or use the referral link so the box fills in for you. If it still fails, reload the signup page and try again, then contact RSI support. RSI publishes no list of error causes, so we will not guess at others.',
  },
  {
    q: 'When does the 50,000 UEC show up?',
    a: "Right away if you enter the code at signup. RSI's Referral Program FAQ says there may be a delay if you add it later. The UEC is spent inside the game, so you need a game package to play and use it.",
    node: (
      <>
        Right away if you enter the code at signup. RSI&rsquo;s FAQ says there may
        be a delay if you add it later. The UEC is spent inside the game, so you
        need a game package to play and use it.{' '}
        <SourceLink href={REFERRAL_FAQ}>Official RSI Referral Program FAQ</SourceLink>
      </>
    ),
  },
  {
    q: 'Can I change my referral code once it is applied?',
    a: 'No. A referral code cannot be changed once an account is created. If you signed up with no code, are past the twenty-four hours and have not bought anything yet, RSI support can close that account. You can then register again with a code.',
    node: (
      <>
        No. A referral code cannot be changed once an account is created. If you
        signed up with no code, are past the twenty-four hours and have not
        bought anything yet, RSI support can close that account. You can then
        register again with a code.{' '}
        <SourceLink href={REFERRAL_FAQ}>Official RSI Referral Program FAQ</SourceLink>
      </>
    ),
  },
]

function buildCommonFaq(bonusActive: boolean): FaqItem[] {
  const lastBonus = REFERRAL_BONUS_HISTORY[0]
  const bonusAnswer = bonusActive
    ? `Yes. ${REFERRAL_BONUS.itemName}${REFERRAL_BONUS.itemDescription ? ` (${REFERRAL_BONUS.itemDescription})` : ''} runs from ${REFERRAL_BONUS.startsAt} to ${REFERRAL_BONUS.endsAt}, on top of the standard 50,000 UEC.`
    : `No. RSI has not announced one. Event bonuses add extra rewards, and they need a game package bought during the event. The last one ran during ${lastBonus.event} and ended ${lastBonus.endedLabel}. The standard 50,000 UEC is always available at signup.`

  return [
    {
      q: 'What is an RSI referral code?',
      a: "It is the same thing as a Star Citizen referral code: a player's personal code from the game's official site, Roberts Space Industries (RSI). A new account that uses one gets 50,000 UEC.",
      node: (
        <>
          It is the same thing as a Star Citizen referral code: a player&rsquo;s
          personal code from the game&rsquo;s official site, Roberts Space
          Industries (RSI). A new account that uses one gets 50,000 UEC.{' '}
          <SourceLink href={REFERRAL_FAQ}>Official RSI Referral Program FAQ</SourceLink>
        </>
      ),
    },
    {
      q: 'What is the Star Citizen referral (enlistment) code?',
      a: 'The Star Citizen referral code is STAR-GCQJ-N6NC. Enter it in the Referral Code box when you create your RSI account to tie a 50,000 UEC bonus to that account.',
      node: (
        <>
          It is <strong className="text-starwhite">STAR-GCQJ-N6NC</strong>. Enter
          it in the Referral Code box when you create your RSI account to tie a
          50,000 UEC bonus to that account.
        </>
      ),
    },
    {
      q: 'Is a purchase needed to get the referral bonus?',
      a: `No purchase is needed to tie the 50,000 UEC to your account. RSI's Referral Program FAQ says anyone registering with a personal code "will automatically get 50,000 UEC". RSI's signup page describes the same UEC as currency you earn "after buying a game package". You need a game package to actually play and spend it.`,
      node: (
        <>
          No purchase is needed to tie the 50,000 UEC to your account. RSI&rsquo;s
          Referral Program FAQ says anyone registering with a personal code
          &ldquo;will automatically get 50,000 UEC&rdquo;. RSI&rsquo;s signup page
          describes the same UEC as currency you earn &ldquo;after buying a game
          package&rdquo;. You need a game package to actually play and spend it.
          The exact wording is in{' '}
          <a href="#what-rsi-says" className={link}>
            What RSI says
          </a>{' '}
          above, and this claim is tracked in our{' '}
          <Link href="/fact-check" className={link}>
            fact-check ledger
          </Link>
          .
        </>
      ),
    },
    {
      q: 'Is STAR-GCQJ-N6NC verified and still working?',
      a: `Yes. It was last checked on the live RSI signup page on ${VERIFIED_DISPLAY}, and the page showed "Referral code successfully applied!" with the referrer named. It has been checked daily since ${DAILY_CHECKS_SINCE_DISPLAY}, and every check is in the dated log on this page.`,
      node: (
        <>
          Yes. It was last checked on the live RSI signup page on{' '}
          {VERIFIED_DISPLAY}, and the page showed &ldquo;Referral code
          successfully applied!&rdquo; with the referrer named. It has been
          checked daily since {DAILY_CHECKS_SINCE_DISPLAY}, and every check is in
          the{' '}
          <a href="#verification-log" className={link}>
            verification log
          </a>
          .
        </>
      ),
    },
    {
      q: 'Is there a referral bonus event right now?',
      a: bonusAnswer,
      node: (
        <>
          {bonusAnswer}{' '}
          <a href="#bonus-events" className={link}>
            See past referral bonuses
          </a>
          .
        </>
      ),
    },
    {
      q: 'Are there Star Citizen promo codes or discount codes?',
      a: 'A referral code does not lower the price of a game package. Coupon, promo, discount, and redeem codes are covered on the redeem codes page.',
      node: (
        <>
          A referral code does not lower the price of a game package. Coupon,
          promo, discount, and redeem codes are covered on the{' '}
          <Link href="/beyond-the-basics/redeem-codes" className={link}>
            redeem codes page
          </Link>
          .
        </>
      ),
    },
    {
      q: 'Does the referral code work during a Free Fly event?',
      a: 'Yes. A referral code applies whenever you create an account, event or not. Free Fly windows let anyone play free for a limited time. The referral bonus is a separate, always-available part of signing up.',
      node: (
        <>
          Yes. A referral code applies whenever you create an account, event or
          not. <Term name="Free Fly">Free Fly</Term> windows let anyone play free
          for a limited time. The referral bonus is a separate, always-available
          part of signing up.
        </>
      ),
    },
    {
      q: 'Does the referral bonus apply to Squadron 42?',
      a: 'No, and we know of no separate Squadron 42 referral code. The referral code is applied to your RSI account, and the 50,000 UEC bonus is spent inside Star Citizen. Squadron 42 is a separate single-player game on the same account, so the bonus does not change the campaign itself. RSI says Squadron 42 releases on June 30, 2027. Its announcement post asks players to wishlist the game and does not mention pre-orders.',
      node: (
        <>
          No, and we know of no separate{' '}
          <Term name="Squadron 42">Squadron 42</Term> referral code. The referral
          code is applied to your RSI account, and the 50,000 UEC bonus is spent
          inside Star Citizen. Squadron 42 is a separate single-player game on the
          same account, so the bonus does not change the campaign itself. RSI says
          Squadron 42 releases on June 30, 2027.{' '}
          <SourceLink href={SQ42_DATE_POST}>Official RSI blog post</SourceLink>{' '}
          Its announcement post asks players to wishlist the game and does not
          mention pre-orders.
        </>
      ),
    },
    {
      q: 'What is the RSI referral program?',
      a: "A new account that signs up with a referral code gets 50,000 UEC. The player whose code was used earns a Recruitment Point once the new player buys a game package and spends at least $40 USD. The full list of rewards those points unlock is on RSI's own Referral Program page.",
      node: (
        <>
          A new account that signs up with a referral code gets 50,000 UEC. The
          player whose code was used earns a Recruitment Point once the new player
          buys a game package and spends at least $40 USD. The full list of
          rewards those points unlock is on RSI&rsquo;s own{' '}
          <SourceLink href={REFERRAL_PROGRAM}>Referral Program page</SourceLink>.{' '}
          <SourceLink href={REFERRAL_FAQ}>Official RSI Referral Program FAQ</SourceLink>
        </>
      ),
    },
    {
      q: 'What are the Star Citizen referral rewards?',
      a: "A new account that signs up with a referral code gets 50,000 UEC. The player whose code you used earns a Recruitment Point once you buy a game package and spend at least $40 USD on the Pledge Store. Recruitment Points unlock the referrer's rewards automatically. They never reduce your 50,000 UEC.",
      node: (
        <>
          You get 50,000 UEC on your new account. The player whose code you used
          earns a Recruitment Point once you buy a game package and spend at
          least $40 USD on the Pledge Store. Those points unlock the
          referrer&rsquo;s rewards automatically. They never reduce your bonus.{' '}
          <SourceLink href={REFERRAL_FAQ}>Official RSI Referral Program FAQ</SourceLink>
        </>
      ),
    },
    {
      q: 'Is there a Star Citizen referral code generator?',
      a: "No. Every referral code is a real player's personal code from their RSI account. Any valid code gives the same 50,000 UEC bonus; the only difference is who is credited as the referrer.",
    },
    {
      q: 'How do I find my own Star Citizen referral code?',
      a: 'Sign in on the RSI website and open the official Referral Program page, which shows your code and your recruitment rewards. You can also see it by clicking your account icon at the top right of the RSI website.',
      node: (
        <>
          Sign in on the RSI website and open the official{' '}
          <SourceLink href={REFERRAL_PROGRAM}>Referral Program page</SourceLink>.
          It shows your code and your recruitment rewards. You can also see it by
          clicking your account icon at the top right of the RSI website.{' '}
          <SourceLink href={REFERRAL_FAQ}>Official RSI Referral Program FAQ</SourceLink>
        </>
      ),
    },
    {
      q: 'What is the difference between a referral code and a redeem code?',
      a: 'A referral code is entered once, at account signup, and ties a 50,000 UEC bonus to your account. Redeem codes are for gifts and event promotions instead, and they are entered after you have an account.',
      node: (
        <>
          A referral code is entered once, at account signup, and ties the 50,000
          UEC bonus to your account. Redeem codes are for gifts and event
          promotions instead, and you enter them once you have an account. See{' '}
          <Link href="/beyond-the-basics/redeem-codes" className={link}>
            redeem codes and gift codes
          </Link>
          .
        </>
      ),
    },
    {
      q: 'Why do some guides still say 5,000 UEC?',
      a: "They may describe RSI's old referral program. RSI rebuilt the program in 2025, and its announcement says anyone joining with your referral code gets 50,000 UEC. The new program went live on July 2, 2025. RSI's announcement does not state the old amount, so we cannot confirm the 5,000 figure ourselves.",
      node: (
        <>
          They may describe RSI&rsquo;s old referral program. RSI rebuilt the
          program in 2025. Its announcement says anyone joining with your
          referral code &ldquo;gets 50,000 UEC&rdquo;.{' '}
          <SourceLink href={PROGRAM_RELAUNCH}>Official RSI blog post</SourceLink>{' '}
          The new program went live on July 2, 2025.{' '}
          <SourceLink href={PROGRAM_LIVE_POST}>Official RSI blog post</SourceLink>{' '}
          RSI&rsquo;s announcement does not state the old amount, so we cannot
          confirm the 5,000 figure ourselves.
        </>
      ),
    },
  ]
}

function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="mt-6 space-y-6">
      {items.map((f) => (
        <div key={f.q} className="card-surface rounded-lg border border-white/5 p-5">
          <h3 className="mb-2 font-semibold text-starwhite">{f.q}</h3>
          <p className="text-sm leading-relaxed text-starwhite/70">{f.node ?? f.a}</p>
        </div>
      ))}
    </div>
  )
}

export default function ReferralCodePage() {
  const freeFlyStatus = getFreeFlyStatus()
  const bonusActive = isReferralBonusActive()
  const commonFaq = buildCommonFaq(bonusActive)
  // FAQPage structured data — built from the same arrays as the visible
  // "Code not working?" and "Common questions" sections.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [...TROUBLESHOOTING_FAQ, ...commonFaq].map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  return (
    <>
      <NavBar />
      <main className="bg-navy">
        <BreadcrumbsJsonLd
          items={[
            { name: 'Home', url: '/' },
            { name: 'Referral Code', url: '/referral-code' },
          ]}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />

        <header className="border-b border-white/5 bg-gradient-to-b from-navy to-navyLight/40 pb-12 pt-32 sm:pt-40">
          <div className="container-narrow">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted hover:text-gold"
            >
              <ArrowLeft size={12} aria-hidden /> Day One Citizen
            </Link>
            <p className="mt-5 font-mono text-xs text-gold">Referral</p>
            <h1 className="heading-display mt-2 text-3xl sm:text-5xl">{H1}</h1>
            {/* Answer block (40–60 words): what the code gives, where it goes,
                whether a purchase is needed. Keep it in sync with the FAQ. */}
            <p
              id="answer"
              className="mt-4 max-w-2xl text-base leading-relaxed text-starwhite/85"
            >
              <strong className="text-starwhite">
                The Star Citizen referral code is STAR-GCQJ-N6NC.
              </strong>{' '}
              It gives a new account a <Term name="UEC">50,000 UEC</Term> bonus.
              Enter it in the Referral Code box on the{' '}
              <Term name="RSI">RSI</Term> signup page, or let the gold button fill it
              in. No purchase is needed to tie the bonus to your
              free account. To play, you need a{' '}
              <Term name="Game Package">game package</Term> (from $60 list).
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <CopyCode code={SITE.referralCode} />
              <CTAButton
                external
                href={SITE.referralUrl}
                trackingLabel="referral-code-hero-applied"
                size="lg"
              >
                Sign up with the code applied
              </CTAButton>
            </div>
            <p className="mt-4 max-w-2xl text-sm font-semibold text-gold">
              Code last verified: {VERIFIED_DISPLAY} on the live RSI signup
              page. Checked daily since {DAILY_CHECKS_SINCE_DISPLAY}; every check
              is in the{' '}
              <a href="#verification-log" className="underline underline-offset-4">
                dated log
              </a>
              .
            </p>
            <p className="mt-3 max-w-2xl text-xs leading-relaxed text-muted">
              The gold button opens the RSI signup page with the code already
              filled in. This is a referral link. When you enlist with this code
              your account gets the full 50,000 UEC bonus; the referrer may earn a
              small reward too. Your bonus is never reduced.
            </p>
            <p className="mt-3 text-sm">
              <Link
                href="/de/referral-code"
                hrefLang="de"
                lang="de"
                className="text-gold underline-offset-4 hover:underline"
              >
                Diese Seite auf Deutsch →
              </Link>
            </p>
          </div>
        </header>

        <div className="container-narrow space-y-16 py-16">
          <section>
            <h2 className="heading-display text-2xl sm:text-3xl">
              How to use a Star Citizen referral code
            </h2>
            <div className="mt-5 space-y-10 text-base leading-relaxed text-starwhite/85">
              <div>
                <p>
                  <strong className="text-starwhite">
                    1. Open the link — the code fills in automatically.
                  </strong>{' '}
                  Use the button above or the{' '}
                  <a
                    href={SITE.referralUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold underline-offset-4 hover:underline"
                  >
                    RSI enlist page
                  </a>
                  . The{' '}
                  <strong className="text-starwhite">Referral Code</strong> field
                  already shows <strong className="text-starwhite">STAR-GCQJ-N6NC</strong>.
                </p>
                <figure className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src="/images/referral/rsi-referral-panel-applied-2026-09.jpg"
                    alt="The RSI referral panel reading 'You've been referred by Doc Flanigan' with code STAR-GCQJ-N6NC successfully applied"
                    width={1204}
                    height={568}
                    sizes="(min-width: 1024px) 960px, 100vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="bg-navyLight px-4 py-3 text-xs text-muted">
                    The referral panel on the RSI enlist page, with the code already applied.
                  </figcaption>
                </figure>
              </div>

              <div>
                <p>
                  <strong className="text-starwhite">
                    2. Fill in your details and press Enlist Now.
                  </strong>{' '}
                  Enter your account name, email, password, and date of birth.
                  The <strong className="text-starwhite">Account Name</strong> is
                  your public name on RSI, and your pilot name in the game
                  starts as this too. Pick your own name. Do not type the
                  referral code there — the code already sits in its own box.
                  Tick the box to accept the terms. Before you press{' '}
                  <strong className="text-starwhite">Enlist Now</strong>, check
                  that the referral panel still reads &ldquo;Referral code
                  successfully applied!&rdquo;
                </p>
                <figure className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src="/images/referral/rsi-signup-referral-code-field.jpg"
                    alt="The RSI sign-up form with a red arrow pointing to the referral panel showing code STAR-GCQJ-N6NC applied"
                    width={1200}
                    height={1069}
                    sizes="(min-width: 1024px) 960px, 100vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="bg-navyLight px-4 py-3 text-xs text-muted">
                    A filled-in sign-up form. The referral panel on the left confirms the code.
                  </figcaption>
                </figure>
              </div>

              <div>
                <p>
                  <strong className="text-starwhite">3. Confirm your email.</strong>{' '}
                  RSI sends a confirmation message. Your account is not active
                  until you verify it.
                </p>
              </div>

              <div>
                <p>
                  <strong className="text-starwhite">
                    4. Add a game package to your cart.
                  </strong>{' '}
                  A free account holds the bonus, but you need a game package
                  to actually play Star Citizen. RSI now sells one
                  game package, the First Flight Pack. RSI often discounts its
                  packs during big sales, so check the live store price before
                  you buy. Press{' '}
                  <strong className="text-starwhite">Checkout</strong>. Not ready
                  to buy? Wait for a{' '}
                  <Term name="Free Fly">Free Fly</Term> — a limited window when
                  anyone can play free.{' '}
                  {freeFlyStatus === 'upcoming' ? (
                    <>
                      One is announced: {NEXT_FREE_FLY.name}, running{' '}
                      {NEXT_FREE_FLY.label}.{' '}
                      <Link
                        href="/free-fly-events"
                        className="text-gold underline-offset-4 hover:underline"
                      >
                        See the Free Fly details
                      </Link>
                      .
                    </>
                  ) : freeFlyStatus === 'active' ? (
                    <>
                      One is running right now: {NEXT_FREE_FLY.name} (
                      {NEXT_FREE_FLY.label}).{' '}
                      <Link
                        href="/free-fly-events"
                        className="text-gold underline-offset-4 hover:underline"
                      >
                        See how to join
                      </Link>
                      .
                    </>
                  ) : (
                    <>
                      None is announced right now. The{' '}
                      <Link
                        href="/free-fly-events"
                        className="text-gold underline-offset-4 hover:underline"
                      >
                        Free Fly page
                      </Link>{' '}
                      lists the next one when it is.
                    </>
                  )}
                </p>
                <figure className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src="/images/guides/getting-started-add-to-cart-citizen-starter-pack.jpg"
                    alt="RSI store pop-up confirming a starter pack added to the cart, with Checkout outlined"
                    width={952}
                    height={468}
                    sizes="(min-width: 1024px) 952px, 100vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="bg-navyLight px-4 py-3 text-xs text-muted">
                    The cart pop-up. This screenshot shows an earlier starter pack and an old price; the First Flight Pack uses the same checkout steps.
                  </figcaption>
                </figure>
              </div>

              <div>
                <p>
                  <strong className="text-starwhite">5. Check out.</strong>{' '}
                  Add your billing address, then press{' '}
                  <strong className="text-starwhite">Proceed to Pay</strong>.
                  Sales tax may be added to the total.
                </p>
                <figure className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src="/images/referral/rsi-checkout-billing-proceed-to-pay.jpg"
                    alt="RSI checkout address step with red arrows from Add a new address to the saved billing card and the Proceed to Pay button"
                    width={1200}
                    height={819}
                    sizes="(min-width: 1024px) 960px, 100vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="bg-navyLight px-4 py-3 text-xs text-muted">
                    Checkout: pick or add a billing address, then Proceed to Pay.
                  </figcaption>
                </figure>
              </div>

              <div>
                <p>
                  <strong className="text-starwhite">
                    6. Download the RSI Launcher and play.
                  </strong>{' '}
                  Install the RSI Launcher, sign in with your new account, and
                  press Launch Game. Your 50,000 UEC referral bonus is tied to
                  your account.
                </p>
                <figure className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src="/images/launcher/rsi-launcher-home-launch-ready.jpg"
                    alt="The RSI Launcher home screen with Star Citizen installed and ready to launch"
                    width={1051}
                    height={768}
                    sizes="(min-width: 1024px) 960px, 100vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="bg-navyLight px-4 py-3 text-xs text-muted">
                    The RSI Launcher, ready to launch the game.
                  </figcaption>
                </figure>
              </div>

              <p className="text-sm">
                <a
                  href="#not-working"
                  className="font-semibold text-gold underline-offset-4 hover:underline"
                >
                  Code not working or forgot to add it?
                </a>{' '}
                The fixes are below. The same code is also on{' '}
                <TrackedExternalLink
                  href="https://help.dayonecitizen.com/enlist"
                  trackingLabel="ReferralCode-sch-enlist"
                  className="text-gold underline-offset-4 hover:underline"
                >
                  help.dayonecitizen.com/enlist
                </TrackedExternalLink>
                .
              </p>
              <p className="text-sm">
                Enter the code at signup if you can. If you forget, you can
                still add it in your account settings within about{' '}
                <strong className="text-starwhite">twenty-four hours</strong> —
                after that window it cannot be applied.{' '}
                <SourceLink href={REFERRAL_FAQ}>
                  Official RSI Referral Program FAQ
                </SourceLink>
              </p>
            </div>
          </section>

          <section>
            <h2 className="heading-display text-2xl sm:text-3xl">
              What you get
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-starwhite/85">
              <p>
                Using a referral code when you enlist ties a{' '}
                <strong className="text-starwhite">
                  50,000 <Term name="UEC">UEC</Term> bonus
                </strong>{' '}
                to your new account.{' '}
                <SourceLink href={REFERRAL_PROGRAM}>
                  Official RSI Referral Program
                </SourceLink>
              </p>
              <p>
                Do you have to buy anything to get it? RSI&rsquo;s own pages
                word it two ways, so here is what each one says, word for word.
              </p>
              <aside
                id="what-rsi-says"
                aria-label="What RSI says"
                className="rounded-2xl border border-gold/30 bg-navyLight p-6 text-sm leading-relaxed"
              >
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                  What RSI says
                </p>
                <blockquote className="mt-4 border-l-2 border-gold/50 pl-4 text-starwhite">
                  &ldquo;Anyone registering with your personal code will
                  automatically get 50,000 UEC to help kick start their time in
                  the &lsquo;verse.&rdquo;
                </blockquote>
                <p className="mt-2 text-xs text-muted">
                  <SourceLink href={REFERRAL_FAQ}>
                    Official RSI Referral Program FAQ
                  </SourceLink>
                  , last edited {REFERRAL_FAQ_EDITED}
                </p>
                <blockquote className="mt-5 border-l-2 border-gold/50 pl-4 text-starwhite">
                  &ldquo;{SIGNUP_PAGE_QUOTE}&rdquo;
                </blockquote>
                <p className="mt-2 text-xs text-muted">
                  <SourceLink href={SITE.referralUrl}>
                    Official RSI signup page
                  </SourceLink>
                  , wording read on {SIGNUP_PAGE_READ}
                </p>
                <p className="mt-5 text-starwhite/85">
                  The same FAQ says the referrer earns a Recruitment Point when a
                  recruit buys a game package and &ldquo;spends a minimum value
                  of $40 USD on the Pledge Store.&rdquo; That $40 is the
                  referrer&rsquo;s reward condition. It is not a condition on
                  your 50,000 UEC.
                </p>
              </aside>
              <p>
                <strong className="text-starwhite">
                  In plain terms: the bonus is tied to your account the moment
                  you sign up with the code.
                </strong>{' '}
                You need a game package to actually play Star Citizen and
                spend it. It stays on your account permanently either way.
              </p>
              <aside
                id="ship-is-not-the-game"
                aria-label="A ship on its own is not the game"
                className="rounded-2xl border border-ember/40 bg-ember/10 p-6 text-sm leading-relaxed"
              >
                <p className="font-semibold text-starwhite">
                  Buying a ship on its own does not let you play.
                </p>
                <p className="mt-2 text-starwhite/85">
                  A standalone ship from the RSI store does not include the game.
                  It is an add-on for accounts that already own a game package.
                  Buy the game package first, then add ships later if you want
                  them. The{' '}
                  <Link href="/day-one-citizen/buying-the-game" className={link}>
                    buying the game guide
                  </Link>{' '}
                  walks through it.{' '}
                  <SourceLink href={STANDALONE_SHIP_EXAMPLE}>
                    Official RSI store listing
                  </SourceLink>
                </p>
              </aside>
              <p>
                One note on wording you may see elsewhere: the credits are counted in{' '}
                <Term name="UEC">UEC</Term>, the persistent in-game currency you keep
                through updates — not the balance that resets on a{' '}
                <Term name="Wipe">wipe</Term>.
              </p>
            </div>
          </section>

          <section>
            <h2 className="heading-display text-2xl sm:text-3xl">
              Is this legit?
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-starwhite/85">
              <p>
                Yes. The referral program is run by{' '}
                <Term name="RSI">Roberts Space Industries</Term> itself — it is how
                the studio rewards players for bringing in friends. Any valid code
                gives the same 50,000 UEC bonus; this one is mine (Doc_Flanigan).
              </p>
              <p>
                On my side as the referrer, the Recruitment Point only counts if
                you spend at least $40 on a game package. Your 50,000 UEC does
                not depend on it (see{' '}
                <a href="#what-rsi-says" className="text-gold underline-offset-4 hover:underline">
                  What RSI says
                </a>
                ).
              </p>
              <p>
                New to all of this? Start with{' '}
                <Link
                  href="/day-one-citizen/worth-buying"
                  className="text-gold underline-offset-4 hover:underline"
                >
                  whether Star Citizen is worth buying
                </Link>{' '}
                and the{' '}
                <Link
                  href="/day-one-citizen"
                  className="text-gold underline-offset-4 hover:underline"
                >
                  full Day One Citizen guide
                </Link>
                .
              </p>
            </div>
          </section>

          <section id="bonus-events">
            <h2 className="heading-display text-2xl sm:text-3xl">
              Any bonus event running right now?
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-starwhite/85">
              {bonusActive ? (
                <div className="rounded-2xl border border-gold/40 bg-gold/10 p-6">
                  <p>
                    <strong className="text-gold">
                      Yes — a limited-time referral bonus is live:
                    </strong>{' '}
                    {REFERRAL_BONUS.itemName}
                    {REFERRAL_BONUS.itemDescription
                      ? ` — ${REFERRAL_BONUS.itemDescription}`
                      : ''}
                    . It runs from {REFERRAL_BONUS.startsAt} to{' '}
                    {REFERRAL_BONUS.endsAt}, on top of the standard 50,000 UEC.{' '}
                    <SourceLink href={REFERRAL_BONUS.sourceUrl}>
                      {REFERRAL_BONUS.sourceLabel}
                    </SourceLink>
                  </p>
                </div>
              ) : (
                <p>
                  No. RSI has not announced a referral bonus event right now, and
                  none is announced for the coming weeks. During some events, such
                  as <Term name="Free Fly">Free Fly</Term> weeks, RSI adds
                  limited-time rewards on top of the standard bonus. When one is
                  announced, it appears here. The 50,000 UEC bonus itself is
                  always available at signup. Event windows are tracked at{' '}
                  <a
                    href="https://freeflyevent.com"
                    className="text-gold underline-offset-4 hover:underline"
                  >
                    freeflyevent.com
                  </a>
                  .
                </p>
              )}

              <h3 className="pt-4 text-lg font-semibold text-starwhite">
                Referral bonus history
              </h3>
              <p>
                These are recent referral bonuses RSI announced, newest first.
                Each one gave the referrer and the new player an extra item, on
                top of the usual 50,000 UEC. The extra items needed a purchase:
                the new player had to buy a game package or spend at least $40
                during the event.{' '}
                <SourceLink href={REFERRAL_FAQ}>
                  Official RSI Referral Program FAQ
                </SourceLink>
              </p>
              <ul className="space-y-4">
                {REFERRAL_BONUS_HISTORY.map((b) => (
                  <li
                    key={b.event}
                    className="card-surface rounded-lg border border-white/5 p-5 text-sm leading-relaxed"
                  >
                    <strong className="text-starwhite">{b.event}</strong>, ended{' '}
                    {b.endedLabel}. The referrer got {b.referrerReward}. The new
                    player got {b.newPlayerReward}.{' '}
                    <SourceLink href={b.sourceUrl}>Official RSI blog post</SourceLink>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted">
                I found no referral bonus post for IAE 2956, the November 2026
                ship show. This list does not guess at future bonuses. A new one
                is added only after RSI announces it.
              </p>
            </div>
          </section>

          <section id="verification-log">
            <h2 className="heading-display text-2xl sm:text-3xl">
              Verification log
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-starwhite/85">
              <p>
                Most code pages ask you to take their word for it. This one keeps
                receipts — each entry below is a real check against an official
                RSI page.
              </p>
              <ul className="space-y-4">
                {VERIFICATION_LOG.slice(0, 6).map((entry) => (
                  <li
                    key={entry.display + entry.text.slice(0, 20)}
                    className="card-surface rounded-lg border border-white/5 p-5 text-sm leading-relaxed"
                  >
                    <strong className="text-starwhite">{entry.display}</strong>{' '}
                    — {entry.text}
                    {entry.source ? (
                      <>
                        {' '}
                        <SourceLink href={entry.source.href}>
                          {entry.source.label}
                        </SourceLink>
                      </>
                    ) : null}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted">
                The code has been checked daily on the live RSI signup page since{' '}
                {DAILY_CHECKS_SINCE_DISPLAY}, and each check adds an entry here.
                Entries before that date were spot checks.
              </p>
            </div>
          </section>

          <section id="already-signed-up">
            <h2 className="heading-display text-2xl sm:text-3xl">
              Already signed up? Find your situation
            </h2>
            <p className="mt-5 text-base leading-relaxed text-starwhite/85">
              Whether the code can still go on your account depends on two
              things: how old the account is, and whether you have bought
              anything. Pick the line that matches you.{' '}
              <SourceLink href={REFERRAL_FAQ}>Official RSI Referral Program FAQ</SourceLink>
            </p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              <li className="card-surface rounded-lg border border-white/5 p-5 text-sm leading-relaxed">
                <strong className="text-starwhite">No RSI account yet.</strong>{' '}
                <span className="text-starwhite/85">
                  You are in the best spot. Use the signup button on this page.
                  It fills in STAR-GCQJ-N6NC for you, and the bonus is tied to the
                  account the moment you create it.
                </span>
              </li>
              <li className="card-surface rounded-lg border border-white/5 p-5 text-sm leading-relaxed">
                <strong className="text-starwhite">
                  Account made less than twenty-four hours ago.
                </strong>{' '}
                <span className="text-starwhite/85">
                  You can still add it. Sign in on the RSI website and click your
                  account icon at the top right. Enter the code in the box at the
                  bottom of the account summary panel.
                </span>
              </li>
              <li className="card-surface rounded-lg border border-white/5 p-5 text-sm leading-relaxed">
                <strong className="text-starwhite">
                  Older than twenty-four hours, nothing bought.
                </strong>{' '}
                <span className="text-starwhite/85">
                  The code can no longer be added. RSI support can close an account
                  with no purchases, though. You can then sign up again with the
                  code.
                </span>
              </li>
              <li className="card-surface rounded-lg border border-white/5 p-5 text-sm leading-relaxed">
                <strong className="text-starwhite">
                  Older than twenty-four hours, already bought something.
                </strong>{' '}
                <span className="text-starwhite/85">
                  The code cannot be added, and RSI support cannot add it for you.
                  Your account and purchases are not affected. You just will not
                  get the referral bonus on this account.
                </span>
              </li>
            </ul>
          </section>

          <section id="not-working">
            <h2 className="heading-display text-2xl sm:text-3xl">
              Code not working? Fixes and the 24-hour window
            </h2>
            <p className="mt-5 text-base leading-relaxed text-starwhite/85">
              If you forgot the code, you can still add it within twenty-four
              hours of creating your account. These answers cover the usual
              problems.
            </p>
            <FaqList items={TROUBLESHOOTING_FAQ} />
          </section>

          <section>
            <h2 className="heading-display text-2xl sm:text-3xl">Common questions</h2>
            <FaqList items={commonFaq} />
          </section>

          <div className="border-t border-white/10 pt-10">
            <CTAButton
              external
              href={SITE.referralUrl}
              trackingLabel="referral-code-bottom"
              size="lg"
            >
              Start with 50,000 UEC
            </CTAButton>
          </div>

          <nav className="flex items-center justify-between text-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted hover:text-gold"
            >
              <ArrowLeft size={14} aria-hidden /> Home
            </Link>
            <Link
              href="/day-one-citizen"
              className="inline-flex items-center gap-2 text-muted hover:text-gold"
            >
              Day One Citizen guide
            </Link>
          </nav>
        </div>

        <PageSources route="/referral-code" />
      </main>
      <Footer />
      {/* Spacer so the fixed mobile bar never covers the footer's last line */}
      <div className="h-16 md:hidden" aria-hidden />
      <ReferralStickyBar />
    </>
  )
}
