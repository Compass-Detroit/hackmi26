import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { CHALLENGE_SPONSOR_OPTIONS } from "./challengeSponsors";

describe("challenge sponsor sync: studio ↔ frontend", () => {
  const studioSrc = readFileSync(
    resolve("studio-hack-michigan-/schemaTypes/challengeSponsors.ts"),
    "utf8",
  );

  it("every frontend sponsor value exists in the studio schema", () => {
    for (const { value } of CHALLENGE_SPONSOR_OPTIONS) {
      expect(studioSrc).toContain(`value: '${value}'`);
    }
  });

  it("studio and frontend have the same number of sponsor entries", () => {
    const studioValues = [...studioSrc.matchAll(/value:\s*'(\w+)'/g)].map(
      (m) => m[1],
    );
    expect(studioValues.length).toBe(CHALLENGE_SPONSOR_OPTIONS.length);
  });
});
