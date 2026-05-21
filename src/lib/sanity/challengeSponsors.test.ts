import { describe, expect, it } from "vitest";
import {
  buildWinnerBySponsorMap,
  CHALLENGE_SPONSOR_OPTIONS,
  challengeSponsorByKey,
  isSponsorLogoLight,
  normalizeChallengeSponsorKey,
} from "./challengeSponsors";
import type { HackathonProjectPreview } from "./schemas";

describe("challengeSponsors", () => {
  it("maps legacy hackMichigan to Compass Detroit", () => {
    expect(normalizeChallengeSponsorKey("hackMichigan")).toBe("compassDetroit");
    expect(challengeSponsorByKey("hackMichigan").title).toBe("Compass Detroit");
    expect(challengeSponsorByKey("hackMichigan").challengeLabel).toBe(
      "Hack Michigan AI Challenge",
    );
  });

  it("buildWinnerBySponsorMap indexes projects by normalized sponsor key", () => {
    const shorewatch = {
      _id: "p1",
      title: "ShoreWatch",
      slug: { current: "shorewatch" },
      awardingSponsor: "hackMichigan",
    } as HackathonProjectPreview;

    const map = buildWinnerBySponsorMap([shorewatch]);
    expect(map.get("compassDetroit")).toEqual(shorewatch);
  });

  it("resolves compassDetroit as the Hack Michigan AI Challenge sponsor", () => {
    expect(challengeSponsorByKey("compassDetroit").challengeLabel).toBe(
      "Hack Michigan AI Challenge",
    );
  });

  it("normalizeChallengeSponsorKey returns undefined for undefined input", () => {
    expect(normalizeChallengeSponsorKey(undefined)).toBeUndefined();
  });

  it("normalizeChallengeSponsorKey returns undefined for unknown key", () => {
    expect(normalizeChallengeSponsorKey("nonExistentSponsor")).toBeUndefined();
  });

  it('normalizeChallengeSponsorKey returns valid key unchanged', () => {
    expect(normalizeChallengeSponsorKey("dte")).toBe("dte");
  });

  it("challengeSponsorByKey throws for unknown key", () => {
    expect(() =>
      challengeSponsorByKey("bogus" as never),
    ).toThrowError("Unknown challenge sponsor: bogus");
  });

  it("buildWinnerBySponsorMap returns empty map for empty array", () => {
    const map = buildWinnerBySponsorMap([]);
    expect(map.size).toBe(0);
  });

  it("buildWinnerBySponsorMap with duplicate sponsor keys keeps last entry", () => {
    const first = {
      _id: "p1",
      title: "First",
      slug: { current: "first" },
      awardingSponsor: "dte",
    } as HackathonProjectPreview;

    const second = {
      _id: "p2",
      title: "Second",
      slug: { current: "second" },
      awardingSponsor: "dte",
    } as HackathonProjectPreview;

    const map = buildWinnerBySponsorMap([first, second]);
    expect(map.get("dte")).toEqual(second);
  });

  it("isSponsorLogoLight returns true for light surface, false for others", () => {
    const light = CHALLENGE_SPONSOR_OPTIONS.find(
      (s) => s.logoSurface === "light",
    )!;
    expect(isSponsorLogoLight(light)).toBe(true);

    const dark = CHALLENGE_SPONSOR_OPTIONS.find(
      (s) => s.logoSurface !== "light",
    )!;
    expect(isSponsorLogoLight(dark)).toBe(false);
  });

  it.each(CHALLENGE_SPONSOR_OPTIONS)(
    "challengeSponsorByKey resolves $value",
    (option) => {
      const result = challengeSponsorByKey(option.value);
      expect(result).toBe(option);
    },
  );
});

