import "server-only";

import projectContent from "../../content/data/thalivoryn-grove.json";
import { shouldTranslateAssistantQuery } from "./assistant-language";
import {
  createAssistantService,
  createGeminiGenerator,
  createGeminiQueryTranslator,
  ASSISTANT_MODELS,
  type AssistantRequest,
} from "./assistant-service";
import { rankLexicalRecords, type VectorRecord } from "./vector-retrieval";

const reviewedAt = new Date().toISOString();
const portfolioStatements = [
  `Thalivoryn Grove is a fictional gated-villa community concept created for a software-engineering portfolio. It is not an active property listing. ${projectContent.project.summary}`,
  ...projectContent.villaTypes.map(
    (villa) =>
      `Fictional portfolio villa ${villa.name} has a concept area of ${villa.totalAreaSqFt.toLocaleString("en-IN")} square feet across ${villa.floorAreasSqFt.length} levels, with ${villa.bedrooms} bedrooms and ${villa.bathrooms} bathrooms. This is demo data only, not a real property offer.`,
  ),
  ...projectContent.amenities.map(
    (amenity) =>
      `Fictional portfolio amenity concept: ${amenity.name}. ${amenity.description} It is a concept feature and does not describe a real community.`,
  ),
  ...projectContent.specifications.map(
    (specification) =>
      `Fictional portfolio design concept for ${specification.category}: ${specification.details.join(", ")}. This is illustrative content, not a construction specification.`,
  ),
  ...projectContent.location.landmarks.map(
    (landmark) =>
      `Fictional portfolio location example: ${landmark.name} is shown at ${landmark.distanceKm} kilometres for demonstration only. The location and distance are not real or verified.`,
  ),
  "This portfolio application has no real owner, sales contact, phone, WhatsApp destination, current availability, price, legal status, or real estate for sale. Do not invent or imply any of these details.",
];

const portfolioRecords: VectorRecord[] = portfolioStatements.map(
  (text, index) => ({
    id: `chk-thalivoryn-demo-${String(index + 1).padStart(3, "0")}`,
    documentId: "doc-thalivoryn-portfolio",
    sourceId: "KS-THALIVORYN-DEMO",
    text,
    contentHash: "portfolio-demo",
    topics: ["fictional portfolio concept", "thalivoryn grove"],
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
      sourceTitle: "Thalivoryn Grove fictional portfolio dataset",
      effectiveDate: null,
      reviewedAt,
      validUntil: null,
      href: "/portfolio",
    },
    vector: [],
  }),
);

export async function answerAssistantQuestion(request: AssistantRequest) {
  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Assistant generation is not configured.");
  }

  const service = createAssistantService({
    model: ASSISTANT_MODELS.join(" -> "),
    retrieve: async ({ query, minimumScore, topK, language }) => {
      const retrievalQuery = shouldTranslateAssistantQuery(query, language)
        ? await createGeminiQueryTranslator(apiKey)({
            question: query,
            language,
          })
        : query;
      return rankLexicalRecords(retrievalQuery, portfolioRecords, {
        minimumScore,
        topK,
        languageCodes: ["en"],
      });
    },
    generate: createGeminiGenerator(apiKey),
  });

  return service(request);
}
