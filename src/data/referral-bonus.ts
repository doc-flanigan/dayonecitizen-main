/**
 * Tracks any referral bonus promotion CIG has announced beyond the
 * standard 50,000 UEC new-player reward.
 *
 * Maintained by the sc-news agent on every weekly digest run — see
 * `.claude/agents/sc-news.md` -> "Referral bonus detection" for the
 * detection signals and update rules.
 *
 * The site shows the bonus as ACTIVE only when:
 *   1. `active === true`, AND
 *   2. today's date is within [startsAt, endsAt] inclusive.
 *
 * The date check means expired promos shut themselves off automatically
 * once the page revalidates (every 24h via Next.js ISR), even if the
 * agent never gets back around to flipping `active` to false.
 */

export type ReferralBonus = {
  active: boolean
  /** Plain-English item name, e.g. "Aurora MR", "Cyclone-AA". Empty string when no bonus. */
  itemName: string
  /** One-line description for tooltip/card, e.g. "small starter ship". */
  itemDescription: string
  /** ISO YYYY-MM-DD. Empty string when no bonus. */
  startsAt: string
  /** ISO YYYY-MM-DD. Empty string when no bonus. */
  endsAt: string
  /** Comm-Link or Spectrum thread URL announcing the bonus. */
  sourceUrl: string
  /** Plain-English source label, e.g. "Official RSI blog post". */
  sourceLabel: string
}

export const REFERRAL_BONUS: ReferralBonus = {
  active: false,
  itemName: '',
  itemDescription: '',
  startsAt: '',
  endsAt: '',
  sourceUrl: '',
  sourceLabel: '',
}

/**
 * Past limited-time referral bonuses, newest first. Shown on /referral-code.
 * Official RSI comm-links only: each entry quotes the end date and rewards as
 * the comm-link states them. Add an entry only after the RSI comm-link is
 * published. Never forecast a bonus.
 */
export type PastReferralBonus = {
  event: string
  /** End date and time as the comm-link states it. */
  endedLabel: string
  /** Reward for the player who shared the code. */
  referrerReward: string
  /** Reward for the new player who used the code. */
  newPlayerReward: string
  sourceUrl: string
}

export const REFERRAL_BONUS_HISTORY: PastReferralBonus[] = [
  {
    event: 'Foundation Festival 2026',
    endedLabel: 'August 12, 2026, 20:00 UTC',
    referrerReward: 'an Argo ATLS power suit',
    newPlayerReward: 'a “Ready for Anything” Career Kit (armor, backpack, multi-tool and a rifle)',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/transmission/21225-Foundation-Festival-2026-Referral-Bonus',
  },
  {
    event: 'DefenseCon 2956',
    endedLabel: 'May 27, 2026, 20:00 UTC',
    referrerReward: 'a Drake Dragonfly (a small two-seat hover bike) with Coalfire paint',
    newPlayerReward: 'a DefenseCon Gear Pack (hat, T-shirt and cargo pants)',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/transmission/21084-DefenseCon-2956-Referral-Bonus',
  },
  {
    event: 'Coramor 2956',
    endedLabel: 'February 23, 2026, 20:00 UTC',
    referrerReward: 'a Consolidated Outland HoverQuad (a hover vehicle for rough ground) with Lovestruck paint',
    newPlayerReward: 'a Greycat Aril “Red Alert” armor set',
    sourceUrl:
      'https://robertsspaceindustries.com/en/comm-link/transmission/21008-Coramor-2956-Referral-Bonus',
  },
]

/**
 * True only when the configured promo is flagged active AND the current
 * date is within its window. Used by the weekly-update page to decide
 * whether to render the green "Bonus active" chip and the expanded
 * card body.
 */
export function isReferralBonusActive(now: Date = new Date()): boolean {
  if (!REFERRAL_BONUS.active) return false
  if (!REFERRAL_BONUS.startsAt || !REFERRAL_BONUS.endsAt) return false
  const start = new Date(REFERRAL_BONUS.startsAt + 'T00:00:00Z')
  const end = new Date(REFERRAL_BONUS.endsAt + 'T23:59:59Z')
  return now >= start && now <= end
}
