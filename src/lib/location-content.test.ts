import { describe, expect, it } from "vitest";

import {
  locationCategories,
  locationContent,
  nearestLandmarks,
} from "./location-content";

describe("location content", () => {
  it("maps every fictional landmark to an accessible filter category", () => {
    const categoryIds = new Set(locationCategories.map(({ id }) => id));

    expect(locationContent.landmarks).toHaveLength(6);
    expect(
      locationContent.landmarks.every((landmark) =>
        categoryIds.has(landmark.filterCategory),
      ),
    ).toBe(true);
  });

  it("keeps fictional distances ordered and identifies the demo data", () => {
    expect(nearestLandmarks.map(({ distanceKm }) => distanceKm)).toEqual([
      2.5, 4, 5,
    ]);
    expect(locationContent.publicationNote).toMatch(/fictional/i);
    expect(locationContent.approvalState).toBe("portfolio-demo");
  });
});
