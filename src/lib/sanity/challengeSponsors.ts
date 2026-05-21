/**
 * Sponsor AI challenge tracks — one winning project per sponsor.
 * Keep in sync with `studio-hack-michigan-/schemaTypes/challengeSponsors.ts`.
 */

/** Shape of a single challenge sponsor entry. */
export interface ChallengeSponsor {
  readonly value: string;
  readonly title: string;
  readonly challengeLabel: string;
  readonly logoSrc: string;
  readonly logoHref: string;
  /** Surface the logo sits on — affects chip/wrap background. Defaults to `"dark"`. */
  readonly logoSurface?: "light" | "dark";
}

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
    logoSurface: "light",
  },
  {
    value: "compassDetroit",
    title: "Compass Detroit",
    challengeLabel: "Hack Michigan AI Challenge",
    logoSrc: "/images/site/compass-logo.svg",
    logoHref: "https://compassdetroit.com",
  },
] as const satisfies readonly ChallengeSponsor[];

export type ChallengeSponsorKey =
  (typeof CHALLENGE_SPONSOR_OPTIONS)[number]["value"];

/** Pre-built index for O(1) sponsor lookup by key. */
const SPONSOR_BY_KEY = new Map<
  string,
  (typeof CHALLENGE_SPONSOR_OPTIONS)[number]
>(CHALLENGE_SPONSOR_OPTIONS.map((s) => [s.value, s]));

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
  return SPONSOR_BY_KEY.has(key) ? (key as ChallengeSponsorKey) : undefined;
}

export function challengeSponsorByKey(
  key: ChallengeSponsorStoredKey,
): (typeof CHALLENGE_SPONSOR_OPTIONS)[number] {
  const normalized = normalizeChallengeSponsorKey(key);
  const match = normalized ? SPONSOR_BY_KEY.get(normalized) : undefined;
  if (!match) throw new Error(`Unknown challenge sponsor: ${key}`);
  return match;
}

/** Whether a sponsor entry has a light logo surface. */
export function isSponsorLogoLight(sponsor: ChallengeSponsor): boolean {
  return sponsor.logoSurface === "light";
}

/** Any object that carries an optional `awardingSponsor` key. */
interface HasAwardingSponsor {
  awardingSponsor?: string;
}

/** Index winner objects by normalized `awardingSponsor` (last write wins). */
export function buildWinnerBySponsorMap<T extends HasAwardingSponsor>(
  winners: readonly T[],
): Map<ChallengeSponsorKey, T> {
  const map = new Map<ChallengeSponsorKey, T>();
  for (const project of winners) {
    const key = normalizeChallengeSponsorKey(project.awardingSponsor);
    if (key) map.set(key, project);
  }
  return map;
}
