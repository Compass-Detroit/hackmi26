/**
 * Typed data-fetching wrappers over `sanityClient.fetch`.
 *
 * Design:
 *   - Every fetcher declares its return type explicitly.
 *   - Errors are caught and logged with context; list fetchers degrade to
 *     `[]` so a Sanity outage yields an empty page rather than a build
 *     crash. Detail fetchers return `null` on error/miss.
 *   - Pages never touch GROQ strings or `sanityClient` directly.
 *
 * This keeps pages declarative (they consume typed data) and lets us swap
 * the data source (mock, cached, different CMS) without touching pages.
 */

import { sanityClient } from "./client";
import { QUERIES } from "./queries";
import type {
  HackathonProject,
  HackathonProjectPreview,
  TeamWithProjects,
} from "./schemas";

const strictSanity =
  !import.meta.env.DEV && import.meta.env.PUBLIC_SANITY_STRICT_MODE === "true";

/**
 * Wrap a fetch so a Sanity failure doesn't kill the whole build.
 * Returns `fallback` on error and logs the issue.
 */
async function safeFetch<T>(
  label: string,
  promise: Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await promise;
  } catch (err) {
    console.error(`[sanity] ${label} failed:`, err);
    if (strictSanity) throw err;
    return fallback;
  }
}

/** Shorthand for list-fetchers that normalise Sanity's nullable arrays. */
function fetchList<T>(label: string, query: string): Promise<T[]> {
  return safeFetch(
    label,
    sanityClient.fetch<T[] | null>(query).then((r) => r ?? []),
    [],
  );
}

// ---- Projects --------------------------------------------------------------

export function getProjectSlugs(): Promise<string[]> {
  return fetchList<string>("getProjectSlugs", QUERIES.projectSlugs);
}

export function getProjects(): Promise<HackathonProjectPreview[]> {
  return fetchList<HackathonProjectPreview>("getProjects", QUERIES.projectList);
}

export function getProject(slug: string): Promise<HackathonProject | null> {
  return safeFetch(
    `getProject(${slug})`,
    sanityClient.fetch<HackathonProject | null>(QUERIES.projectBySlug, {
      slug,
    }),
    null,
  );
}

/** Sponsor challenge winners (at most one project per `awardingSponsor`). */
export function getChallengeWinners(): Promise<HackathonProjectPreview[]> {
  return fetchList<HackathonProjectPreview>(
    "getChallengeWinners",
    QUERIES.challengeWinners,
  );
}

// ---- Teams -----------------------------------------------------------------

export function getTeamSlugs(): Promise<string[]> {
  return fetchList<string>("getTeamSlugs", QUERIES.teamSlugs);
}

export function getTeams(): Promise<TeamWithProjects[]> {
  return fetchList<TeamWithProjects>("getTeams", QUERIES.teamList);
}

export function getTeam(slug: string): Promise<TeamWithProjects | null> {
  return safeFetch(
    `getTeam(${slug})`,
    sanityClient.fetch<TeamWithProjects | null>(QUERIES.teamBySlug, { slug }),
    null,
  );
}
