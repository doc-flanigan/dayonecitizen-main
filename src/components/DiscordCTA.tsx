import Link from '@/components/Link'
import { SITE } from '@/lib/site'

// The permanent invite from SITE (Doc, 2026-11-12). Not read from
// NEXT_PUBLIC_DISCORD_INVITE_URL: that Vercel env var held a dead invite.
const DISCORD_URL = SITE.discordInvite

export function DiscordCTA() {
  return (
    <div className="mt-3 text-center">
      <p className="text-sm" style={{ color: '#8892a4' }}>
        Already enlisted?{' '}
        <Link
          href={DISCORD_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#f5b942' }}
          className="underline underline-offset-4 hover:opacity-80 transition-opacity"
        >
          Join the DayOneCitizen Discord
        </Link>{' '}
        for starter help and ship advice.
      </p>
    </div>
  )
}
