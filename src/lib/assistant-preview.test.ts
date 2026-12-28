import { describe, expect, it } from "vitest";

import {
  assistantPreviewSelectionSchema,
  resolveAssistantPreview,
  selectAssistantPreview,
} from "./assistant-preview";

const evidence = new Set(["chk-source-one", "chk-source-two"]);
const base = { evidenceIds: ["chk-source-one"] };

describe("assistant preview response schema", () => {
  it.each([
    [
      "villa",
      { kind: "villa", ...base, villaId: "villa-courtyard-01" },
      "villa-summary",
    ],
    [
      "floor-plan",
      {
        kind: "floor-plan",
        ...base,
        villaId: "villa-courtyard-01",
        mediaIds: ["ground-floor-plan", "first-floor-plan"],
      },
      "floor-plan-gallery",
    ],
    [
      "gallery",
      { kind: "gallery", ...base, mediaIds: ["villa-elevation"] },
      "media-gallery",
    ],
    [
      "map",
      {
        kind: "map",
        ...base,
        landmarkIds: ["landmark-multi-speciality-hospital"],
      },
      "landmark-map",
    ],
    [
      "contact",
      { kind: "contact", ...base, channels: ["call", "whatsapp"] },
      "contact-reference-cards",
    ],
    [
      "document",
      {
        kind: "document",
        ...base,
        documentId: "document-meadowlyn-concept",
        page: 7,
      },
      "document-link",
    ],
    [
      "recommendation",
      {
        kind: "recommendation",
        ...base,
        villaIds: ["villa-courtyard-01"],
        preferences: {
          householdSize: null,
          minBedrooms: 3,
          minAreaSqFt: null,
          maxAreaSqFt: null,
          preferredLevels: null,
          requestedFeatures: [],
          budgetMentioned: false,
          availabilityRequested: false,
        },
      },
      "villa-recommendation",
    ],
    [
      "enquiry-summary",
      {
        kind: "enquiry-summary",
        ...base,
        conversation: "Please arrange a site visit on 2026-11-12 morning",
      },
      "enquiry-summary",
    ],
  ])(
    "resolves the %s selector to a trusted component",
    (_, input, component) => {
      expect(resolveAssistantPreview(input, evidence).component).toBe(
        component,
      );
    },
  );

  it("supports comparisons only within the configured maximum", () => {
    const parsed = assistantPreviewSelectionSchema.safeParse({
      kind: "comparison",
      ...base,
      villaIds: ["villa-one", "villa-two", "villa-three", "villa-four"],
    });
    expect(parsed.success).toBe(false);
  });

  it("rejects arbitrary URLs, text, and component names", () => {
    expect(
      assistantPreviewSelectionSchema.safeParse({
        kind: "gallery",
        ...base,
        mediaIds: ["villa-elevation"],
        component: "custom-html",
        href: "https://untrusted.example",
        title: "Invented claim",
      }).success,
    ).toBe(false);
  });

  it("rejects unknown records and evidence not attached to the answer", () => {
    expect(() =>
      resolveAssistantPreview(
        { kind: "villa", ...base, villaId: "unknown-villa" },
        evidence,
      ),
    ).toThrow("Unknown villa ID");
    expect(() =>
      resolveAssistantPreview(
        {
          kind: "gallery",
          evidenceIds: ["chk-unattached"],
          mediaIds: ["villa-elevation"],
        },
        evidence,
      ),
    ).toThrow("same answer");
  });

  it("allows only floor-plan media in a floor-plan preview", () => {
    expect(() =>
      resolveAssistantPreview(
        {
          kind: "floor-plan",
          ...base,
          villaId: "villa-courtyard-01",
          mediaIds: ["villa-elevation"],
        },
        evidence,
      ),
    ).toThrow("disallowed media ID");
  });

  it("withholds requested channels that lack publication consent", () => {
    const preview = resolveAssistantPreview(
      { kind: "contact", ...base, channels: ["email"] },
      evidence,
    );
    expect(preview.kind).toBe("contact");
    if (preview.kind !== "contact") throw new Error("Unexpected preview kind");
    expect(preview.directory.cards).toEqual([]);
    expect(preview.directory.unavailableChannels).toEqual(["email"]);
  });

  it("withholds contact cards in fictional portfolio mode", () => {
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "+1 555 0100";
    try {
      const preview = resolveAssistantPreview(
        { kind: "contact", ...base, channels: ["whatsapp"] },
        evidence,
      );
      expect(preview.kind).toBe("contact");
      if (preview.kind !== "contact")
        throw new Error("Unexpected preview kind");
      expect(preview.directory.cards).toEqual([]);
      expect(preview.directory.unavailableChannels).toContain("whatsapp");
    } finally {
      delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    }
  });
});

describe("assistant preview intent selection", () => {
  const citation = (evidenceId: string) => ({
    evidenceId,
    sourceId: "KS-001",
    documentId: "document-meadowlyn-concept",
    sourceTitle: "Meadowlyn Grove brochure",
    locator: {
      label: "Page 7",
      pageStart: 7,
      pageEnd: 7,
      sectionPath: [],
    },
    effectiveDate: null,
    reviewedAt: "2026-10-17",
    validUntil: null,
    qualification: "owner-provided",
    href: "/portfolio",
    confidence: {
      level: "high" as const,
      score: 0.9,
      basis: "retrieval-score" as const,
    },
  });

  it.each([
    ["Show me the floor plan", "chk-villa-courtyard-01", "floor-plan"],
    ["Can I see project photos?", "chk-meadowlyn-project-overview", "gallery"],
    [
      "Which hospitals are nearby?",
      "chk-location-multi-speciality-hospital",
      "map",
    ],
    [
      "How can I contact the team?",
      "chk-meadowlyn-portfolio-limitations",
      "contact",
    ],
    ["Open the brochure", "chk-meadowlyn-project-overview", "document"],
    [
      "What villa configuration is available?",
      "chk-villa-courtyard-01",
      "villa",
    ],
    ["Recommend a 3 bedroom villa", "chk-villa-courtyard-01", "recommendation"],
    [
      "Please arrange a site visit",
      "chk-meadowlyn-portfolio-limitations",
      "enquiry-summary",
    ],
    [
      "Can someone call me back?",
      "chk-meadowlyn-portfolio-limitations",
      "enquiry-summary",
    ],
  ])(
    "selects a citation-supported preview for %s",
    (question, evidenceId, kind) => {
      expect(
        selectAssistantPreview(question, [citation(evidenceId)])?.kind,
      ).toBe(kind);
    },
  );

  it("falls back to the approved villa when comparison inventory is insufficient", () => {
    const preview = selectAssistantPreview("Compare the villas", [
      citation("chk-villa-courtyard-01"),
    ]);
    expect(preview?.kind).toBe("villa");
    expect(preview?.evidenceIds).toEqual(["chk-villa-courtyard-01"]);
  });

  it("does not show villa details from a citation that only says price is unavailable", () => {
    expect(
      selectAssistantPreview("What is the current price for this villa?", [
        citation("chk-meadowlyn-portfolio-limitations"),
      ]),
    ).toBeNull();
  });

  it("shows only landmarks that are present in the answer citations", () => {
    const preview = selectAssistantPreview("Which hospitals are nearby?", [
      citation("chk-location-multi-speciality-hospital"),
    ]);
    expect(preview?.kind).toBe("map");
    if (preview?.kind !== "map") throw new Error("Expected a map preview");
    expect(preview.landmarks.map(({ name }) => name)).toEqual([
      "Multi-speciality hospital",
    ]);
    expect(preview.evidenceIds).toEqual([
      "chk-location-multi-speciality-hospital",
    ]);
  });

  it("does not create factual previews when the citations have no matching evidence type", () => {
    const sourceOnly = citation("chk-meadowlyn-portfolio-limitations");
    expect(
      selectAssistantPreview("Show me the floor plan", [sourceOnly]),
    ).toBeNull();
    expect(
      selectAssistantPreview("Which hospitals are nearby?", [sourceOnly]),
    ).toBeNull();
    expect(
      selectAssistantPreview("Recommend a villa", [sourceOnly]),
    ).toBeNull();
  });

  it("returns no preview without answer-scoped evidence or a supported intent", () => {
    expect(selectAssistantPreview("Show the floor plan", [])).toBeNull();
    expect(
      selectAssistantPreview("Hello there", [
        citation("chk-meadowlyn-project-overview"),
      ]),
    ).toBeNull();
  });
});
