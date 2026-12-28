// The /referral-code title takes its "(Mon Year)" from VERIFIED_ON. These tests
// prove the month and year roll over with the first check of a new year, and
// that the daily check date stays out of the pages' JSON-LD dateModified.
// Run: node --test scripts/verification-dates.test.js
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const ROOT = path.join(__dirname, '..')
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8')

const VERIFIED_ON_LINE = /export const VERIFIED_ON = '[^']*'/

/** Loads the real verification.ts with only the VERIFIED_ON date replaced. */
function loadWithDate(date) {
  const source = read('src/data/verification.ts')
  assert.match(source, VERIFIED_ON_LINE)
  const { outputText } = ts.transpileModule(
    source.replace(VERIFIED_ON_LINE, `export const VERIFIED_ON = '${date}'`),
    { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } },
  )
  const mod = { exports: {} }
  new Function('module', 'exports', 'require', outputText)(mod, mod.exports, require)
  return mod.exports
}

test('a check on 2026-12-31 still shows Dec 2026', () => {
  const v = loadWithDate('2026-12-31')
  assert.equal(v.VERIFIED_MONTH_SHORT, 'Dec 2026')
  assert.equal(v.VERIFIED_DISPLAY, 'December 31, 2026')
})

test('the first check of 2027 rolls the title month to Jan 2027', () => {
  const v = loadWithDate('2027-01-01')
  assert.equal(v.VERIFIED_MONTH_SHORT, 'Jan 2027')
  assert.equal(v.VERIFIED_MONTH, 'January 2027')
  assert.equal(v.VERIFIED_DISPLAY, 'January 1, 2027')
})

test('the /referral-code title uses the derived month, not a typed one', () => {
  const title = read('src/app/referral-code/page.tsx').match(/^const TITLE = .*$/m)[0]
  assert.ok(title.includes('(${VERIFIED_MONTH_SHORT})'), title)
  assert.doesNotMatch(title, /20\d\d/)
})

test('JSON-LD dates on both pages come from pageDates alone', () => {
  for (const route of ['/referral-code', '/beyond-the-basics/redeem-codes']) {
    const source = read(`src/app${route}/page.tsx`)
    const article = source.match(/^const articleJsonLd = \{[\s\S]*?^\}/m)[0]
    assert.ok(article.includes(`\n  ...pageDates('${route}'),`), route)
    assert.doesNotMatch(article, /dateModified:|VERIFIED_/, route)
  }
})
