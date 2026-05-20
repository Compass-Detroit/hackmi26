import type { HackathonProjectPreview } from "./schemas";

/**
 * Sponsor AI challenge tracks — one winning project per sponsor.
 * Keep in sync with `studio-hack-michigan-/schemaTypes/challengeSponsors.ts`.
 */
export const CHALLENGE_SPONSOR_OPTIONS = [
  {
    value: "dte",
    title: "DTE Energy",
    challengeLabel: "DTE AI Challenge",
    logoSrc: "/images/sponsors/gold-dte-300x.webp",
    logoHref: "https://www.dteenergy.com",
  },
  {
    value: "startMidwest",
    title: "StartMidwest",
    challengeLabel: "StartMidwest AI Challenge",
    logoSrc: "/images/sponsors/media-startMidwest.webp",
    logoHref: "https://www.start-midwest.com/",
  },
  {
    value: "aiCollectiveDetroit",
    title: "The AI Collective Detroit",
    challengeLabel: "The AI Collective Detroit Challenge",
    logoSrc: "/images/sponsors/com_AI_Collective_Detroit.png",
    logoHref: "https://www.aicollective.com/chapters/detroit",
    logoSurface: "light" as const,
  },
  {
    value: "compassDetroit",
    title: "Compass Detroit",
    challengeLabel: "Hack Michigan AI Challenge",
    logoSrc: "/images/site/compass-logo.svg",
    logoHref: "https://compassdetroit.com",
  },
] as const;

export type ChallengeSponsorKey =
  (typeof CHALLENGE_SPONSOR_OPTIONS)[number]["value"];

/** Index Sanity winner projects by normalized `awardingSponsor` (last write wins). */
export function buildWinnerBySponsorMap(
  winners: readonly HackathonProjectPreview[],
): Map<ChallengeSponsorKey, HackathonProjectPreview> {
  const map = new Map<ChallengeSponsorKey, HackathonProjectPreview>();
  for (const project of winners) {
    const key = normalizeChallengeSponsorKey(project.awardingSponsor);
    if (key) map.set(key, project);
  }
  return map;
}

/** @deprecated Studio value before Compass was named explicitly — maps to `compassDetroit`. */
export const CHALLENGE_SPONSOR_LEGACY_KEYS = {
  hackMichigan: "compassDetroit",
} as const satisfies Record<string, ChallengeSponsorKey>;

export type ChallengeSponsorStoredKey =
  | ChallengeSponsorKey
  | keyof typeof CHALLENGE_SPONSOR_LEGACY_KEYS;

export function normalizeChallengeSponsorKey(
  key: string | undefined,
): ChallengeSponsorKey | undefined {
  if (!key) return undefined;
  if (key in CHALLENGE_SPONSOR_LEGACY_KEYS) {
    return CHALLENGE_SPONSOR_LEGACY_KEYS[
      key as keyof typeof CHALLENGE_SPONSOR_LEGACY_KEYS
    ];
  }
  if (CHALLENGE_SPONSOR_OPTIONS.some((s) => s.value === key)) {
    return key as ChallengeSponsorKey;
  }
  return undefined;
}

export function challengeSponsorByKey(
  key: ChallengeSponsorStoredKey,
): (typeof CHALLENGE_SPONSOR_OPTIONS)[number] {
  const normalized = normalizeChallengeSponsorKey(key);
  if (!normalized) throw new Error(`Unknown challenge sponsor: ${key}`);
  const match = CHALLENGE_SPONSOR_OPTIONS.find((s) => s.value === normalized);
  if (!match) throw new Error(`Unknown challenge sponsor: ${key}`);
  return match;
}
