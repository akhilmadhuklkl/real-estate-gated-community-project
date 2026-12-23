import { describe, expect, it } from "vitest";

import {
  buildPortfolioKnowledgeRecords,
  isKnowledgeSourceRetrievalEligible,
  portfolioKnowledgeSource,
} from "./portfolio-knowledge";

describe("portfolio knowledge provenance", () => {
  it("keeps stable evidence IDs and useful locators for every content area", () => {
    const records = buildPortfolioKnowledgeRecords();
    const ids = records.map(({ id }) => id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain("chk-villa-courtyard-01");
    expect(ids).toContain("chk-amenity-garden-pavilion");
    expect(ids).toContain("chk-spec-materials");
    expect(ids).toContain("chk-location-multi-speciality-hospital");
    expect(ids).toContain("chk-meadowlyn-portfolio-limitations");
    expect(
      records.find(({ id }) => id === "chk-amenity-garden-pavilion")?.locator
        .label,
    ).toBe("Amenities — Garden pavilion");
  });

  it("provides source status and never invents a human review date", () => {
    const records = buildPortfolioKnowledgeRecords();

    expect(portfolioKnowledgeSource).toMatchObject({
      id: "KS-MEADOWLYN-DEMO",
      type: "dataset",
      approvalState: "portfolio-demo",
      reviewedAt: null,
      retrievalEligible: true,
    });
    expect(records.every((record) => record.citation.reviewedAt === null)).toBe(
      true,
    );
    expect(
      records.every(
        (record) => record.citation.approvalState === "portfolio-demo",
      ),
    ).toBe(true);
  });

  it("uses stable SHA-256 hashes and category-specific search terms", () => {
    const records = buildPortfolioKnowledgeRecords();
    const villa = records.find(({ id }) => id === "chk-villa-courtyard-01");
    const amenity = records.find(
      ({ id }) => id === "chk-amenity-garden-pavilion",
    );

    expect(villa?.contentHash).toMatch(/^sha256:[a-f0-9]{64}$/);
    expect(villa?.topics).toContain("bedrooms");
    expect(amenity?.topics).toContain("facilities");
    expect(villa?.contentHash).not.toBe(amenity?.contentHash);
  });

  it("retrieves only explicitly eligible approved or portfolio-demo sources", () => {
    const asOf = new Date("2026-11-01T00:00:00.000Z");
    expect(
      isKnowledgeSourceRetrievalEligible(portfolioKnowledgeSource, asOf),
    ).toBe(true);
    expect(
      isKnowledgeSourceRetrievalEligible(
        portfolioKnowledgeSource,
        asOf,
        "awaiting-approval",
      ),
    ).toBe(false);
    expect(
      isKnowledgeSourceRetrievalEligible(
        {
          ...portfolioKnowledgeSource,
          approvalState: "awaiting-approval",
        },
        asOf,
      ),
    ).toBe(false);
    expect(
      isKnowledgeSourceRetrievalEligible(
        {
          ...portfolioKnowledgeSource,
          validUntil: "2026-10-31T23:59:59.000Z",
        },
        asOf,
      ),
    ).toBe(false);
    expect(
      isKnowledgeSourceRetrievalEligible(
        { ...portfolioKnowledgeSource, retrievalEligible: false },
        asOf,
      ),
    ).toBe(false);
    expect(
      isKnowledgeSourceRetrievalEligible(
        {
          ...portfolioKnowledgeSource,
          approvalState: "approved",
          reviewedAt: "2026-10-10T00:00:00.000Z",
        },
        asOf,
        "portfolio-demo",
      ),
    ).toBe(false);
    expect(
      isKnowledgeSourceRetrievalEligible(
        { ...portfolioKnowledgeSource, approvalState: "approved" },
        asOf,
        "approved",
      ),
    ).toBe(false);
  });
});
