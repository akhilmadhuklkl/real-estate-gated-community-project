import { describe, expect, it } from "vitest";

import { project } from "./project-content";

describe("project content", () => {
  it("loads the portfolio-backed project record", () => {
    expect(project.project.name).toBe("Thalivoryn Grove");
    expect(project.villaTypes[0]?.totalAreaSqFt).toBe(2800);
    expect(project.amenities.length).toBeGreaterThan(0);
  });
});
