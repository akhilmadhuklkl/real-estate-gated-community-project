import { describe, expect, it } from "vitest";

import {
  buildVillaComparisonRows,
  filterVillas,
  MAX_COMPARISON_VILLAS,
  villaCatalogue,
} from "./villas-content";

describe("villa catalogue", () => {
  it("maps the fictional portfolio villa", () => {
    expect(villaCatalogue[0]).toMatchObject({
      totalAreaSqFt: 2800,
      levels: 2,
      bedrooms: 4,
      bathrooms: 4,
      availability: "portfolio-demo",
    });
  });

  it("filters by floor name and area band", () => {
    expect(filterVillas(villaCatalogue, "ground", "all")).toHaveLength(1);
    expect(filterVillas(villaCatalogue, "", "2500-plus")).toHaveLength(1);
  });

  it("builds comparison rows without replacing unknown values", () => {
    const rows = buildVillaComparisonRows(villaCatalogue);

    expect(MAX_COMPARISON_VILLAS).toBe(3);
    expect(rows.find((row) => row.id === "total-area")?.values).toEqual([
      "2,800 sq ft",
    ]);
    expect(rows.find((row) => row.id === "bedrooms")?.values).toEqual(["4"]);
    expect(rows.find((row) => row.id === "features")?.values).toEqual([
      "Not supplied in the current source",
    ]);
  });
});
