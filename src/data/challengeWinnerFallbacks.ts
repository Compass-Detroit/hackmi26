import type { ChallengeSponsorKey } from "../lib/sanity/challengeSponsors";

/**
 * Published winner slugs/titles until every project is tagged in Sanity.
 * Remove entries as `awardingSponsor` is set on live documents.
 */
export const CHALLENGE_WINNER_FALLBACKS: Record<
  ChallengeSponsorKey,
  { projectSlug: string; projectTitle: string; teamName?: string }
> = {
  dte: {
    projectSlug: "poleproof",
    projectTitle: "PoleProof: Predicting Wind Turbine Pole Integrity",
  },
  startMidwest: {
    projectSlug: "trestle",
    projectTitle: "Trestle — Midwest Founder Resource Discover Engine",
  },
  aiCollectiveDetroit: {
    projectSlug: "verify-ai-agents",
    projectTitle: "Verify AI Agents",
  },
  compassDetroit: {
    projectSlug: "shorewatch",
    projectTitle: "ShoreWatch: A Detroit Waterway Monitoring System",
    teamName: "Team Dunamis",
  },
};
