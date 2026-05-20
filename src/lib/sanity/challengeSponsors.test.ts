import { describe, expect, it } from "vitest";
import {
  buildWinnerBySponsorMap,
  challengeSponsorByKey,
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
});
