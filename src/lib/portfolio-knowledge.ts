import projectContent from "../../content/data/meadowlyn-grove.json";
import type { VectorRecord } from "./vector-retrieval";

type PortfolioStatement = {
  text: string;
  topics: string[];
};

export function buildPortfolioKnowledgeRecords(
  reviewedAt: string,
): VectorRecord[] {
  const statements: PortfolioStatement[] = [
    {
      text: `Meadowlyn Grove is a fictional gated-villa community concept created for a software-engineering portfolio. It is not an active property listing. ${projectContent.project.summary}`,
      topics: ["project", "overview", "community", "portfolio", "fictional"],
    },
    ...projectContent.villaTypes.map((villa) => ({
      text: `Fictional portfolio villa ${villa.name} has a concept area of ${villa.totalAreaSqFt.toLocaleString("en-IN")} square feet across ${villa.floorAreasSqFt.length} levels, with ${villa.bedrooms} bedrooms and ${villa.bathrooms} bathrooms. This is demo data only, not a real property offer.`,
      topics: [
        "villa",
        "villas",
        "home",
        "residence",
        "configuration",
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
    })),
    ...projectContent.amenities.map((amenity) => ({
      text: `Fictional portfolio amenity concept: ${amenity.name}. ${amenity.description} It is a concept feature and does not describe a real community.`,
      topics: [
        "amenity",
        "amenities",
        "facility",
        "facilities",
        "feature",
        "features",
        amenity.name,
      ],
    })),
    ...projectContent.specifications.map((specification) => ({
      text: `Fictional portfolio design concept for ${specification.category}: ${specification.details.join(", ")}. This is illustrative content, not a construction specification.`,
      topics: [
        "specification",
        "specifications",
        "design",
        "materials",
        "construction",
        specification.category,
        ...specification.details,
      ],
    })),
    ...projectContent.location.landmarks.map((landmark) => ({
      text: `Fictional portfolio location example: ${landmark.name} is shown at ${landmark.distanceKm} kilometres for demonstration only. The location and distance are not real or verified.`,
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
    })),
    {
      text: "This portfolio application has no real owner, sales contact, phone, WhatsApp destination, current availability, price, legal status, or real estate for sale. Do not invent or imply any of these details.",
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
    },
  ];

  return statements.map(({ text, topics }, index) => ({
    id: `chk-meadowlyn-demo-${String(index + 1).padStart(3, "0")}`,
    documentId: "doc-meadowlyn-portfolio",
    sourceId: "KS-MEADOWLYN-DEMO",
    text,
    contentHash: "portfolio-demo",
    topics,
    language: { code: "en", translationState: "original" },
    locator: {
      label: "Fictional portfolio content",
      pageStart: null,
      pageEnd: null,
      sectionPath: [],
    },
    qualification:
      "Fictional portfolio demonstration only. Do not treat this as real property information.",
    citation: {
      sourceTitle: "Meadowlyn Grove fictional portfolio dataset",
      effectiveDate: null,
      reviewedAt,
      validUntil: null,
      href: "/portfolio",
    },
    vector: [],
  }));
}
