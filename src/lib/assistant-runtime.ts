import "server-only";

import { shouldTranslateAssistantQuery } from "./assistant-language";
import {
  createAssistantService,
  createGeminiGenerator,
  createGeminiQueryTranslator,
  ASSISTANT_MODELS,
  type AssistantRequest,
} from "./assistant-service";
import { rankLexicalRecords } from "./vector-retrieval";
import { buildPortfolioKnowledgeRecords } from "./portfolio-knowledge";

const portfolioRecords = buildPortfolioKnowledgeRecords(
  new Date().toISOString(),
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
