# SEO desk

Shared to-do list for this repo. Scott's SEO desk writes the items after each review. Claude Code reads this file before it changes content, copy, metadata, schema, or SEO, and follows the Rules below.

When an Open item is finished, move it to Done. Keep the date and the PR or commit. Never delete an item the SEO desk wrote.

The SEO desk updates this file after each review.

Last updated: 2026-12-01.

Checked against the repo on 2026-12-01 (HEAD `16f6b8f`). Line numbers below are from that check. The 2026-12-01 referral-landing audit was read against an older snapshot (`8f77a93`). Where they differ, this file uses the current repo.

## Rules

Shared rules from the SEO desk, 2026-12-01. These apply to every Star Citizen site. On this repo they apply to every content, copy, metadata, schema, and SEO change.

- Referral code is `STAR-GCQJ-N6NC`. New accounts get 50,000 UEC at signup. Never change the code.
- Scott checks the code daily. Copy, meta, schema, and ads say "checked daily" or "verified daily". They do not say "monthly". Show a visible "last verified" date from one source: `src/data/verification.ts`, served at `/api/referral-verified`.
- Live Google Ads copy, and the site must match it. Headline: "Verified Daily". Callout: "Code Checked Daily". Other callouts: "50,000 UEC Signup Bonus", "Free Starter Guides", "Unofficial Fan Guide", "Plain-English Steps". The ad says "No Purchase Needed". Pages must say, in plain words, that a free account gets the bonus and that playing needs a game package.
- `https://dayonecitizen.com/referral-code` is the one canonical referral page. No other page or site targets "star citizen referral code". Link to this page instead.
- Hub is dayonecitizen.com. Keep: starcitizenhelp.com, freeflyevent.com, iheldtheline.com, bestspacesim.com. After Jan 1, 2027, redirect: highestfundedgame, o7meaning, o7citizen, pledgemeaning, 42ndsquadron, verifytheverse, screferralreward, screferralbonus. Targets from the 2026-12-01 phase-out list:
  - highestfundedgame.com → a funding-tracker page on dayonecitizen.com or starcitizenhelp.com (see IDEA-011)
  - o7meaning.com → an existing glossary or "what does o7 mean" page on dayonecitizen.com or starcitizenhelp.com
  - o7citizen.com → the same glossary target, then the hub
  - pledgemeaning.com → `https://dayonecitizen.com/day-one-citizen/pledge-vs-purchase`
  - 42ndsquadron.com → `https://iheldtheline.com/42nd-squadron` and `https://iheldtheline.com/odin-system`
  - verifytheverse.com → `https://dayonecitizen.com/`
  - screferralreward.com and screferralbonus.com → `https://dayonecitizen.com/referral-code`
  - screferralreward.com already 301s to `/referral-code` (killed 2026-07-27). Leave that redirect in place.
- Free Fly ended November 27, 2026. Remove dated "upcoming" claims that have passed.
- This is an unofficial fan site. Do not add claims that are not already true.

## Open

Priority order. Audit items 1–8 first. Ideas-board rows for dayonecitizen.com after those.

- [ ] **1. Daily verification date, and no month locked in the title.**
  - `src/data/verification.ts` lines 12–14: `VERIFIED_ON` is `2026-11-17`, `VERIFIED_DISPLAY` is `November 17, 2026`, `VERIFIED_MONTH` is `November 2026`. The visible date should be today or yesterday. Do not invent a check. The date moves only after a real confirmation on the live RSI enlist page, recorded by `scripts/record-referral-check.mjs` or the referral-check workflow.
  - Title: `src/app/referral-code/page.tsx` line 38 builds `Star Citizen Referral Code (${VERIFIED_MONTH})`. Do not hard-code a month. Use `(2026)`, or show the month only when `VERIFIED_ON` falls in the current month.
  - `scripts/record-referral-check.mjs` line 76 still writes `VERIFIED_MONTH` as "Month Year" on every check. `/api/referral-verified` (`src/app/api/referral-verified/route.ts`) still returns `month` for the other sites. Change the title on this page. Leave the API field until those sites are updated.
  - Stale threshold: `.github/workflows/referral-check.yml` line 37 is `MAX_AGE_DAYS: "3"` (the comment on lines 8–9 matches). Drop it to 2. The audit's "30" is out of date.
  - One-click recording: `workflow_dispatch` still opens a PR (same file, lines 100–117). Make that path auto-merge, or commit straight to main, so a check is one click. The portfolio-root command `npm run verify-referral -- --attest` already commits straight to main. Do not add a second writer that can race it.
  - Wording that already says "checked daily", and Article `dateModified` via `withVerifiedDate`, are in Done. Do not redo them.

- [ ] **2. Remove the email-screenshot placeholder.**
  - `src/app/referral-code/page.tsx` lines 356–359: `<ShotPlaceholder file="03-confirm-email.jpg" caption="The RSI email-verification step after signup" />`.
  - `public/images/referral/manifest.json`: `03-confirm-email.jpg` has `"captured": false`.
  - Add the real RSI email-verification screenshot, or delete the block. Follow `docs/screenshot-intake.md` if a shot is dropped in `inbox/referral/`.

- [ ] **3. Strip expired IAE and Free Fly copy.**
  - `src/app/referral-code/page.tsx` lines 370–372: delete the hard-coded "IAE 2956 runs November 13 to 27, 2026" sentence.
  - Same file, lines 401–406: this is the branch that renders now. `src/data/next-free-fly.ts` ends the event at `2026-11-27T20:00:00Z`, so `getFreeFlyStatus()` is `ended`. Rewrite that branch. It currently says the next Free Fly "is expected around IAE in late November" and "has not been announced yet". Do not invent the next date. Point readers at freeflyevent.com.
  - Same file, lines 474–482: still says the paint gift is on starcitizenhelp.com/enlist. The gift ended November 28, 2026. Remove that claim.
  - Same claim on `src/app/beyond-the-basics/redeem-codes/page.tsx` lines 180–189.
  - Cart shot, lines 410–419: `/images/guides/getting-started-add-to-cart-citizen-starter-pack.jpg` is an older starter pack at $45. The manifest entry is `public/images/referral/manifest.json` (`getting-started-add-to-cart-citizen-starter-pack.jpg`). Replace it with a First Flight Pack cart shot, or keep the figcaption honest and short until the new shot exists.
  - Also dated, same event: `src/app/day-one-citizen/starter-package/page.tsx` lines 353–359 ("CIG has confirmed IAE 2956 for November 13 to 27, 2026"). Update that sentence so it does not read as upcoming.
  - `#welcome-gift` (lines 585–603) already says the gift ended. Leave that anchor. It is in Done.

- [ ] **4. One plain line under the signup button: do I have to buy anything?**
  - `src/app/referral-code/page.tsx`, in the hero, under the code and the "Sign up with the code applied" button (the block ends at line 258).
  - Example: "A free account gets the 50,000 UEC. To play, you need a game package (First Flight Pack, $60 list)."
  - Match the FAQ to that line. Visible FAQ is lines 695–713. FAQPage JSON-LD is lines 145–149. Both still say RSI "describes it two ways."
  - Same gap on the German page. `src/app/de/referral-code/page.tsx` says "ohne Kauf" (line 36 and the Article description near line 110), "ohne Kaufpflicht" (line 49), and "ganz ohne Kauf" (line 153), without the "you need a package to play" half.
  - `src/app/beyond-the-basics/redeem-codes/page.tsx` lines 129–130 say "with no purchase needed" and stop there. When item 6 is done, that sentence has to carry both halves or point at `/referral-code`.

- [ ] **5. Google tag and the RSI enlist conversion.**
  - No gtag, GA4, or Google Ads tag is loaded. `src/app/layout.tsx` loads Vercel Analytics, Speed Insights, and `OutboundLinkTracker` (mounted at line 169).
  - Load gtag once in `src/app/layout.tsx` with `next/script` (`strategy="afterInteractive"`), ID `AW-18562621974`. `@next/third-parties/google` is the other option.
  - Add `src/lib/ads-conversion.ts` with `reportEnlist()`. It calls `window.gtag?.('event','conversion',{send_to:'AW-18562621974/<LABEL>', transport_type:'beacon'})`. The label is Waiting on Scott. Do not invent one. Do not ship a placeholder label.
  - Call `reportEnlist()` from the one listener in `src/components/OutboundLinkTracker.tsx` (lines 25–40) when the host is robertsspaceindustries.com and the path starts with `/enlist`. That covers the hero button, the sticky bar, the referral bar, the inline "RSI enlist page" link, and the footer "Use my code", once each.
  - Optional: a second label from `CopyCode` `onCopy` (`src/components/CopyCode.tsx` line 28), only if Scott creates that conversion too.
  - Keep `/api/log` and the Vercel `Outbound` event. They are the cross-check. This conversion is a proxy. Real signups happen on RSI.
  - Consent Mode v2 for EEA/UK visitors: default `ad_storage`, `ad_user_data`, and `ad_personalization` to denied in those regions, so cookieless pings and modeled conversions still work. Or add a consent banner.
  - Privacy copy currently promises no advertising cookies. Update `src/app/privacy-policy/page.tsx` lines 151–152 and `src/app/cookie-policy/page.tsx` lines 11, 43, and 62–64 in the same change.
  - Verify with Tag Assistant and the conversion action's "Recording conversions" status, after the label exists.

- [ ] **6. Retitle redeem-codes so it stops competing for the referral query.**
  - `src/app/beyond-the-basics/redeem-codes/page.tsx` line 20, `TITLE`: `Star Citizen Codes (2026): One Code Works for Every New Account`. `DESCRIPTION` is lines 21–22 and leads with the referral code. `metadata.title` uses `absolute` (line 25), so the layout template does not append the site name.
  - Visible H1, lines 120–122, is different: `Star Citizen Redeem Codes (2026): The One Code That Works`. The lede (lines 124–130) and the referral callout (lines 154–189) also target the referral query.
  - Retitle around redeem, gift, and promo codes. Example: "Star Citizen Redeem Codes (2026): Gift & Event Codes Explained".
  - Keep the referral mention to one short FAQ that links to `/referral-code` with the anchor text "Star Citizen referral code". A short FAQ already exists (JSON-LD lines 58–72, visible FAQ lines 288–308). Shrink the lede and the callout so they do not repeat the full pitch. Also drop the ended paint-gift sentence (item 3).
  - starcitizenhelp.com/enlist is not in this repo. Pointing that page at the hub is IDEA-001.

- [ ] **7. FAQ answers for the queries the ads pay for.**
  - Add short Q&As on `src/app/referral-code/page.tsx`, in both places that must match: FAQPage JSON-LD (lines 131–200) and the visible "Common questions" section (starts at line 682).
  - "What are Star Citizen referral rewards / the referral program?"
  - "Is there a referral code generator or randomizer?" Answer: no. Any valid code gives the same 50,000 UEC.
  - "Where do I find my own referral code?" Answer: RSI account → Referral Program.
  - "Where are redeem codes?" Link to `/beyond-the-basics/redeem-codes`.
  - German queries ("empfehlungscode") already have a page: `src/app/de/referral-code/page.tsx`. Send that traffic there. Do not make a second German URL.

- [ ] **8. Small image, name, and Twitter fixes.**
  - Add `sizes="(max-width: 768px) 100vw, 720px"` to the five `<Image>` tags on `src/app/referral-code/page.tsx`: lines 307, 337, 410, 431, and 454. None of them set `sizes`.
  - Drop `priority` from the step-1 image (line 312). It sits below the signup button. The LCP element is text.
  - `src/components/CopyCode.tsx` line 55: `aria-label` is `` `Copy referral code ${code}` ``. On the large chip the visible text starts with the code, then the word "Copy" (`copyLabel`). The accessible name should start with the text a visitor sees. Compact chips hide the code and show only `copyLabel`.
  - Page metadata (lines 40–59) sets an Open Graph title and description and does not set Twitter. The card falls back to the site defaults in `src/app/layout.tsx` lines 109–114. Set a page-specific Twitter title and description.
  - Optional: `src/app/sitemap.ts` line 22, change `/referral-code` from `changeFrequency: 'monthly'` to `'daily'`. Do this after items 1–7.

- [ ] **IDEA-001 (lower). One canonical referral URL across the network.**
  - On this site, item 6 is the work. Queries to consolidate onto `/referral-code`: star citizen referral code, referral code star citizen, star citizen referral codes, star citizen referal code, rsi referral code, star citizen referral code 2026, star citizen referral code after sign up, star citizen referral code free ship.
  - Evidence (Search Console, 2026-09-01 to 2026-11-30): "star citizen referral code" was 8 clicks / 928 impressions / position 10.93 on the hub, split between `/beyond-the-basics/redeem-codes` (7 clicks / 787 impressions / position 9.40) and `/referral-code` (1 click / 169 impressions / position 22.28).
  - Outside this repo: starcitizenhelp.com/enlist also appeared for that query (0 clicks / 132 impressions / position 21.23). Point its primary link and anchor at `https://dayonecitizen.com/referral-code`, or 301 it here if that page is retired.
  - This repo still links out to that enlist page from `src/app/referral-code/page.tsx` lines 475–481 and `src/app/beyond-the-basics/redeem-codes/page.tsx` lines 182–188. Stop sending the referral query back out. The paint-gift half of those sentences is item 3.

- [ ] **IDEA-004 (lower). Keep redeem-codes as the coupon and promo page.**
  - Same file as item 6: `src/app/beyond-the-basics/redeem-codes/page.tsx`. Do this after the retitle.
  - The page is already the hub's top URL (271 clicks / 9,230 impressions / position 7.34 in the same 91 days). Head queries to keep: star citizen redeem codes, star citizen codes, star citizen coupon code 2026, star citizen coupon code.
  - Zero-click queries already at positions 5–8: "star citizen coupon codes 2026" (0 clicks / 164 impressions / position 6.30), "rsi coupon codes" (0 / 61 / position 7.13). Tighten the title and snippet for those. Do not add a second coupon URL.
  - starcitizenhelp.com/enlist also showed for "star citizen coupon code 2026" (0 clicks / 38 impressions / position 7.89). That cannibal is on the other site.

- [ ] **IDEA-005 (lower). A clearer fleet-viewer page or section.**
  - `src/app/tools/page.tsx` is the only tools URL. Title line 13: "Star Citizen Tools — Fleet Viewer & More". Open Graph title line 21: "Star Citizen Fleet Viewer & Tools — StarJump, Erkul & More". There is no dedicated fleet-viewer route.
  - "star citizen fleet viewer": 12 clicks / 972 impressions / 1.23% CTR / position 9.36 (28 days: 11 clicks / 904 impressions / position 9.15). Related: fleet viewer star citizen, star jump fleet viewer, starjump fleetviewer, star citizen fleetviewer, star citizen tools, star citizen ship viewer.
  - Page-level, `/tools`: 69 clicks / 7,656 impressions / position 9.86. Give the fleet viewer a dedicated, clearly titled page, or a much tighter section on `/tools`.

- [ ] **IDEA-011 (lower). A funding-tracker page, only if highestfundedgame.com redirects.**
  - No funding-tracker URL exists on this site. The homepage (`src/app/page.tsx`) already says Star Citizen is the highest-funded game. Do not split that into a second URL before this item is the chosen home.
  - After Jan 1, 2027, if highestfundedgame.com redirects, publish one page for: star citizen funding tracker, star citizen total funding, star citizen funding, star citizen money raised, rsi funding tracker, most crowdfunded game, how much has star citizen raised.
  - On that domain (91 days): 5 clicks / 1,348 impressions. "star citizen funding tracker" was 0 clicks / 129 impressions / position 10.56. Only the homepage there had clicks.

- [ ] **IDEA-012 (lower). Starter-pack and First Flight Pack snippets.**
  - `src/app/day-one-citizen/starter-package/page.tsx` title line 18: "Star Citizen First Flight Pack (2026)". Page: 23 clicks / 2,750 impressions / position 8.00.
  - Queries with almost no clicks: "star citizen starter pack" (1 click / 168 impressions / position 11.28), "star citizen first flight pack" (1 / 131 / position 8.81), "star citizen starter package" (1 / 24 / position 8.83), "star citizen game packages" (1 / 15 / position 14.60).
  - `src/app/day-one-citizen/first-flight/page.tsx` is the takeoff lesson (title line 19: "Star Citizen First Flight — Take Off & Land"), 0 clicks / 523 impressions / position 8.31. Leave it as the flight lesson. The pack page is starter-package. German twin: `src/app/de/starterpaket`.
  - "Is it free" stays on freeflyevent.com/is-star-citizen-free. Do not add another hub URL for that query.
  - The dated IAE sentence on the starter-package page is item 3.

## Waiting on Scott

- [ ] **Create the Google Ads conversion and paste the label here.** Goals → Conversions → New → Website → manual setup. Name: "RSI enlist click". Category: Sign-up (or Outbound click). Count: One. Primary. 30-day click window. Tag ID is `AW-18562621974` (account conversion ID 18562621974). Account had zero conversion actions on 2026-12-01, status `NOT_CONVERSION_TRACKED`. Auto-tagging is on. Optional second action: "Referral code copy". Item 5 cannot ship `send_to` until the label is in this file.
- [ ] **Advertiser verification before December 20, 2026.**

## Done

- [x] **Ads wording and the November keyword (2026-12-01, Google Ads).** Headline "Verified This Month" → "Verified Daily". Description "Verified monthly" → "Verified daily". Keyword "star citizen referral code november 2026" paused. No site commit.
- [x] **Page says "checked daily" (2026-12-01, commit `16f6b8f`, PR #244).** Hero (`src/app/referral-code/page.tsx` lines 259–261), meta description (line 42), FAQPage answer (line 172), and the verification-log footer (line 677). The audit's "Re-checked monthly" lines are gone. Article `dateModified` follows the check date through `withVerifiedDate` (`src/data/verification.ts` lines 21–25, used at page line 72). The date value is still November 17, 2026. That remains item 1.
- [x] **Welcome-gift block already says it ended (2026-11-28, commit `9f6b49e`).** `src/app/referral-code/page.tsx` lines 585–603, anchor `#welcome-gift`. Keep it. Other gift and IAE sentences are still item 3.
