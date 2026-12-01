// Google Ads measurement for dayonecitizen.com.
//
// The Google tag loads once, in src/app/layout.tsx (next/script). Consent
// Mode v2 defaults: ad and analytics storage DENIED for visitors in the EU,
// EEA, UK and Switzerland (Google's consent regions); granted elsewhere. There
// is no consent banner, so in those regions Google only gets cookieless pings.
// allow_ad_personalization_signals is off (layout config): conversion
// measurement only, no remarketing audiences.
//
// The "RSI enlist click" conversion fires from
// src/components/OutboundLinkTracker.tsx when a click goes to
// robertsspaceindustries.com/enlist.

export const GOOGLE_ADS_ID = 'AW-18562621974'

// >>> PASTE THE CONVERSION LABEL HERE <<<
// Google Ads -> Goals -> Conversions -> "RSI enlist click" -> Tag setup ->
// "Use Google tag": copy the part after the slash in send_to,
// e.g. send_to: 'AW-18562621974/AbCdEfGhIjk' -> 'AbCdEfGhIjk'.
// While this is empty, no conversion is sent (click logging still runs).
export const ENLIST_CONVERSION_LABEL = '226TCMf8lMMdEJbErJNF'

// EU 27 + EEA (Iceland, Liechtenstein, Norway) + UK + Switzerland.
export const CONSENT_DENIED_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
  'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES',
  'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
]

// Runs before any Google script (strategy="beforeInteractive").
export const CONSENT_DEFAULTS_SCRIPT = [
  'window.dataLayer=window.dataLayer||[];',
  'function gtag(){dataLayer.push(arguments);}',
  `gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',region:${JSON.stringify(CONSENT_DENIED_REGIONS)}});`,
  "gtag('consent','default',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});",
].join('')
