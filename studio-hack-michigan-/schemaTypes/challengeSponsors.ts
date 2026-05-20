/**
 * Sponsor AI challenge tracks — one winning project per sponsor.
 * Keep in sync with `src/lib/sanity/challengeSponsors.ts`.
 */
export const CHALLENGE_SPONSOR_OPTIONS = [
  {value: 'dte', title: 'DTE Energy — DTE AI Challenge'},
  {value: 'startMidwest', title: 'StartMidwest — StartMidwest AI Challenge'},
  {
    value: 'aiCollectiveDetroit',
    title: 'The AI Collective Detroit — AI Collective Detroit Challenge',
  },
  {
    value: 'compassDetroit',
    title: 'Compass Detroit — Hack Michigan AI Challenge',
  },
] as const

export type ChallengeSponsorValue =
  (typeof CHALLENGE_SPONSOR_OPTIONS)[number]['value']
