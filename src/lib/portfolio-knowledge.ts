import { createHash } from "node:crypto";
import projectContent from "../../content/data/meadowlyn-grove.json";
import sourceManifest from "../../content/data/assistant-knowledge-sources.json";
import { z } from "zod";

import type { VectorRecord } from "./vector-retrieval";

const sourceSchema = z
  .object({
    id: z.string().min(1),
    documentId: z.string().min(1),
    title: z.string().min(1),
    type: z.enum([
      "brochure",
      "owner-confirmation",
      "website",
      "dataset",
      "other",
    ]),
    approvalState: z.enum([
      "observed",
      "development-reference",
      "awaiting-approval",
      "approved",
      "rejected",
      "superseded",
      "portfolio-demo",
    ]),
    retrievalEligible: z.boolean(),
    reviewedAt: z.string().datetime().nullable(),
    validUntil: z.string().datetime().nullable(),
    href: z.string().nullable(),
    qualification: z.string().min(1),
  })
  .strict();

const sourceManifestSchema = z
  .object({
    schemaVersion: z.literal("1.0.0"),
    sources: z.array(sourceSchema).min(1),
  })
  .strict();

const manifest = sourceManifestSchema.parse(sourceManifest);
const sourceById = new Map(
  manifest.sources.map((source) => [source.id, source]),
);
export type KnowledgeSource = z.infer<typeof sourceSchema>;

function requirePortfolioKnowledgeSource(): KnowledgeSource {
  const source = sourceById.get("KS-MEADOWLYN-DEMO");
  if (!source) throw new Error("Portfolio knowledge source is missing.");
  return source;
}

export const portfolioKnowledgeSource = requirePortfolioKnowledgeSource();

export function isKnowledgeSourceRetrievalEligible(
  source: KnowledgeSource,
  asOf = new Date(),
  itemApprovalState: KnowledgeSource["approvalState"] = source.approvalState,
): boolean {
  const approvedForAssistant =
    (source.approvalState === "approved" && itemApprovalState === "approved") ||
    (source.approvalState === "portfolio-demo" &&
      itemApprovalState === "portfolio-demo");
  const current =
    !source.validUntil ||
    new Date(source.validUntil).getTime() >= asOf.getTime();
  const approvedSourceHasReviewDate =
    source.approvalState !== "approved" || Boolean(source.reviewedAt);
  return (
    source.retrievalEligible &&
    approvedForAssistant &&
    current &&
    approvedSourceHasReviewDate
  );
}

type PortfolioStatement = {
  id: string;
  text: string;
  approvalState: KnowledgeSource["approvalState"];
  topics: string[];
  locator: {
    label: string;
    sectionPath: string[];
  };
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function buildPortfolioKnowledgeRecords(): VectorRecord[] {
  const statements: PortfolioStatement[] = [
    {
      id: "chk-meadowlyn-project-overview",
      text: `Meadowlyn Grove is a fictional gated-villa community concept created for a software-engineering portfolio. It is not an active property listing. ${projectContent.project.summary}`,
      approvalState: projectContent.project
        .approvalState as KnowledgeSource["approvalState"],
      topics: ["project", "overview", "community", "portfolio", "fictional"],
      locator: {
        label: "Project overview",
        sectionPath: ["Project overview"],
      },
    },
    ...projectContent.villaTypes.map((villa) => ({
      id: `chk-${villa.id}`,
      text: `Fictional portfolio villa ${villa.name} has a concept area of ${villa.totalAreaSqFt.toLocaleString("en-IN")} square feet across ${villa.floorAreasSqFt.length} levels, with ${villa.bedrooms} bedrooms and ${villa.bathrooms} bathrooms. This is demo data only, not a real property offer.`,
      approvalState: villa.approvalState as KnowledgeSource["approvalState"],
      topics: [
        "villa",
        "villas",
        "home",
        "homes",
        "residence",
        "configuration",
        "layout",
        "bedroom",
        "bedrooms",
        "bathroom",
        "bathrooms",
        "area",
        "size",
        "floor",
        "levels",
        villa.name,
      ],
      locator: {
        label: `Villa catalogue — ${villa.name}`,
        sectionPath: ["Villa catalogue", villa.name],
      },
    })),
    ...projectContent.amenities.map((amenity) => ({
      id: `chk-${amenity.id}`,
      text: `Fictional portfolio amenity concept: ${amenity.name}. ${amenity.description} It is a concept feature and does not describe a real community.`,
      approvalState: amenity.approvalState as KnowledgeSource["approvalState"],
      topics: [
        "amenity",
        "amenities",
        "facility",
        "facilities",
        "feature",
        "features",
        "shared",
        "planned",
        "resident",
        "residents",
        amenity.name,
      ],
      locator: {
        label: `Amenities — ${amenity.name}`,
        sectionPath: ["Amenities", amenity.name],
      },
    })),
    ...projectContent.specifications.map((specification) => ({
      id: `chk-${specification.id}`,
      text: `Fictional portfolio design concept for ${specification.category}: ${specification.details.join(", ")}. This is illustrative content, not a construction specification.`,
      approvalState:
        specification.approvalState as KnowledgeSource["approvalState"],
      topics: [
        "specification",
        "specifications",
        "design",
        "materials",
        "construction",
        specification.category,
        ...specification.details,
      ],
      locator: {
        label: `Specifications — ${specification.category}`,
        sectionPath: ["Specifications", specification.category],
      },
    })),
    ...projectContent.location.landmarks.map((landmark) => ({
      id: `chk-location-${slugify(landmark.name)}`,
      text: `Fictional portfolio location example: ${landmark.name} is shown at ${landmark.distanceKm} kilometres for demonstration only. The location and distance are not real or verified.`,
      approvalState: projectContent.location
        .approvalState as KnowledgeSource["approvalState"],
      topics: [
        "location",
        "landmark",
        "nearby",
        "distance",
        "kilometres",
        "km",
        landmark.name,
        landmark.category,
      ],
      locator: {
        label: `Illustrative location — ${landmark.name}`,
        sectionPath: ["Illustrative location", landmark.name],
      },
    })),
    {
      id: "chk-meadowlyn-portfolio-limitations",
      text: "This portfolio application has no real owner, sales contact, phone, WhatsApp destination, current availability, price, legal status, or real estate for sale. Do not invent or imply any of these details.",
      approvalState: "portfolio-demo",
      topics: [
        "owner",
        "contact",
        "phone",
        "whatsapp",
        "reach",
        "representative",
        "sales",
        "availability",
        "available",
        "price",
        "cost",
        "costs",
        "budget",
        "legal",
        "approval",
        "sale",
        "booking",
        "book",
        "purchase",
        "buy",
      ],
      locator: {
        label: "Portfolio limitations and unconfirmed details",
        sectionPath: ["Portfolio limitations"],
      },
    },
  ];

  const eligibleStatements = statements.filter(({ approvalState }) =>
    isKnowledgeSourceRetrievalEligible(
      portfolioKnowledgeSource,
      new Date(),
      approvalState,
    ),
  );

  return eligibleStatements.map(
    ({ id, text, topics, locator, approvalState }) => ({
      id,
      documentId: portfolioKnowledgeSource.documentId,
      sourceId: portfolioKnowledgeSource.id,
      text,
      contentHash: `sha256:${createHash("sha256").update(text).digest("hex")}`,
      topics,
      language: { code: "en", translationState: "original" },
      locator: {
        label: locator.label,
        pageStart: null,
        pageEnd: null,
        sectionPath: locator.sectionPath,
      },
      qualification: portfolioKnowledgeSource.qualification,
      citation: {
        sourceTitle: portfolioKnowledgeSource.title,
        sourceType: portfolioKnowledgeSource.type,
        approvalState,
        effectiveDate: null,
        reviewedAt: portfolioKnowledgeSource.reviewedAt,
        validUntil: portfolioKnowledgeSource.validUntil,
        href: portfolioKnowledgeSource.href,
      },
      vector: [],
    }),
  );
}
