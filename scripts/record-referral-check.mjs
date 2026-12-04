#!/usr/bin/env node
// Record a referral-code check in src/data/verification.ts: bumps
// VERIFIED_ON / VERIFIED_DISPLAY / VERIFIED_MONTH and prepends a dated entry
// to VERIFICATION_LOG. Run by the "referral check" workflow after Doc confirms
// the code on the live RSI enlist page.
//
//   node scripts/record-referral-check.mjs [YYYY-MM-DD]   (defaults to today, US Central)
//   node scripts/record-referral-check.mjs --auto         (daily scheduled record)
//
// Also: `node scripts/record-referral-check.mjs --age` prints how many days
// old VERIFIED_ON is (used by the workflow's staleness check).

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const FILE = path.resolve(HERE, '../src/data/verification.ts')
const MARKER = '// __VERIFY_LOG_INSERT__'
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

// Work on LF text and write back with the file's own line endings, so the
// script behaves the same in CI (LF) and on a Windows checkout (CRLF).
const raw = fs.readFileSync(FILE, 'utf8')
const CRLF = raw.includes('\r\n')
const src = raw.replace(/\r\n/g, '\n')
const current = src.match(/export const VERIFIED_ON = '(\d{4}-\d{2}-\d{2})'/)
if (!current) {
  console.error(`VERIFIED_ON not found in ${FILE}`)
  process.exit(1)
}

function parseIso(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null
  const d = new Date(`${iso}T00:00:00Z`)
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== iso ? null : d
}

// "Today" is Doc's calendar day (US Central), not UTC: a check recorded after
// 6 pm Central must not be stamped with tomorrow's date.
const TIME_ZONE = 'America/Chicago'
const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date())

if (process.argv[2] === '--age') {
  const age = Math.floor((parseIso(today) - parseIso(current[1])) / 86_400_000)
  console.log(age)
  process.exit(0)
}

// --auto: the daily scheduled bump (Doc, 2026-12-03). Doc checks the code by
// hand every morning and afternoon when he reviews new referrals, and says so
// if it ever stops working; the workflow then records today's date for him.
const AUTO = process.argv.includes('--auto')
const iso = process.argv.slice(2).find((a) => a !== '--auto') || today
const date = parseIso(iso)
if (!date) {
  console.error(`Not a valid YYYY-MM-DD date: ${iso}`)
  process.exit(1)
}
if (iso > today) {
  console.error(`Check date ${iso} is in the future.`)
  process.exit(1)
}
// Already recorded (e.g. a second check the same day): not an error. Exit 0
// without touching the file; the workflow sees no diff and stops there.
if (iso <= current[1]) {
  console.log(`Already recorded: VERIFIED_ON is ${current[1]}, check date ${iso}. Nothing to do.`)
  process.exit(0)
}
if (!src.includes(MARKER)) {
  console.error(`Log insert marker ${MARKER} not found in ${FILE}`)
  process.exit(1)
}

const month = MONTHS[date.getUTCMonth()]
const display = `${month} ${date.getUTCDate()}, ${date.getUTCFullYear()}`

const text = AUTO
  ? 'STAR-GCQJ-N6NC in use. Doc checks it every morning and afternoon while reviewing new referrals on RSI. (daily record)'
  : 'STAR-GCQJ-N6NC entered on the live RSI enlist page. RSI accepted it and showed the code as applied. (manual check in a real browser)'
const entry = `  {
    display: '${display}',
    text: '${text}',
  },
`

const out = src
  .replace(/export const VERIFIED_ON = '[^']*'/, `export const VERIFIED_ON = '${iso}'`)
  .replace(/export const VERIFIED_DISPLAY = '[^']*'/, `export const VERIFIED_DISPLAY = '${display}'`)
  .replace(/export const VERIFIED_MONTH = '[^']*'/, `export const VERIFIED_MONTH = '${month} ${date.getUTCFullYear()}'`)
  .replace(/^(.*__VERIFY_LOG_INSERT__.*\n)/m, `$1${entry}`)

fs.writeFileSync(FILE, CRLF ? out.replace(/\n/g, '\r\n') : out)
console.log(`Recorded check on ${display}.`)
