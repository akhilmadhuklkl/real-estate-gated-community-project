// @vitest-environment node

import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { createGoogle } from "@ai-sdk/google";
import { embedMany } from "ai";
import evaluationCases from "../../content/data/assistant-retrieval-evaluation.json";
import holdoutEvaluationCases from "../../content/data/assistant-retrieval-holdout.json";
import { describe, expect, it } from "vitest";

import { buildPortfolioKnowledgeRecords } from "./portfolio-knowledge";
import { rankLexicalRecords, rankVectorRecords } from "./vector-retrieval";
import type { RetrievalEvaluationCase } from "./retrieval-evaluation";
import type { VectorRecord } from "./vector-retrieval";

const modelId = "gemini-embedding-001";
const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();
const liveDescribe = apiKey ? describe : describe.skip;
const cases = evaluationCases as RetrievalEvaluationCase[];
const holdoutCases = holdoutEvaluationCases as RetrievalEvaluationCase[];
const thresholds = [0.45, 0.55, 0.65, 0.75, 0.85, 0.95, 1.05];
const minimumLexicalScore = 0.45;

function scoreRetrieval(
  casesToScore: RetrievalEvaluationCase[],
  retrieve: (testCase: RetrievalEvaluationCase) => string[],
): { correct: number; total: number; accuracy: number; failures: string[] } {
  const failures: string[] = [];
  for (const testCase of casesToScore) {
    const ids = retrieve(testCase);
    const passed =
      testCase.expectedEvidenceIds.length === 0
        ? ids.length === 0
        : testCase.expectedEvidenceIds.some((id) => ids.includes(id));
    if (!passed) failures.push(testCase.id);
  }
  return {
    correct: casesToScore.length - failures.length,
    total: casesToScore.length,
    accuracy: (casesToScore.length - failures.length) / casesToScore.length,
    failures,
  };
}

liveDescribe("live hybrid retrieval comparison", () => {
  it("compares lexical baseline with embedding plus lexical ranking", async () => {
    if (!apiKey)
      throw new Error("The retrieval evaluation API key is unavailable.");

    const baseRecords = buildPortfolioKnowledgeRecords();
    const google = createGoogle({ apiKey });
    const model = google.embedding(modelId);
    const documentResult = await embedMany({
      model,
      values: baseRecords.map((record) => record.text),
      maxParallelCalls: 2,
      providerOptions: { google: { taskType: "RETRIEVAL_DOCUMENT" } },
      telemetry: { isEnabled: false },
    });
    const allCases = [...cases, ...holdoutCases];
    const queryTexts = allCases.map((testCase) =>
      testCase.language && testCase.language !== "en"
        ? testCase.query
        : (testCase.retrievalQuery ?? testCase.query),
    );
    const queryResult = await embedMany({
      model,
      values: queryTexts,
      maxParallelCalls: 2,
      providerOptions: { google: { taskType: "RETRIEVAL_QUERY" } },
      telemetry: { isEnabled: false },
    });

    if (
      documentResult.embeddings.length !== baseRecords.length ||
      queryResult.embeddings.length !== allCases.length ||
      documentResult.embeddings.some(
        (vector) => vector.length !== queryResult.embeddings[0]?.length,
      )
    ) {
      throw new Error(
        "Embedding provider returned missing or inconsistent vectors.",
      );
    }

    const vectorRecords = baseRecords.map((record, index) => ({
      ...record,
      vector: documentResult.embeddings[index],
    })) as VectorRecord[];
    const queryVectorByCaseId = new Map(
      allCases.map((testCase, index) => [
        testCase.id,
        queryResult.embeddings[index],
      ]),
    );
    const lexical = scoreRetrieval(cases, (testCase) =>
      rankLexicalRecords(
        testCase.retrievalQuery ?? testCase.query,
        baseRecords,
        {
          minimumScore: 0.45,
          topK: 3,
        },
      ).map(({ id }) => id),
    );
    const hybridByThreshold = thresholds.map((minimumScore) => ({
      minimumScore,
      ...scoreRetrieval(cases, (testCase) => {
        const queryVector = queryVectorByCaseId.get(testCase.id);
        if (!queryVector) return [];
        return rankVectorRecords(
          queryVector,
          vectorRecords,
          { minimumScore, minimumLexicalScore, topK: 3 },
          testCase.retrievalQuery ?? testCase.query,
        ).map(({ id }) => id);
      }),
    }));
    const bestHybrid = [...hybridByThreshold].sort(
      (left, right) =>
        right.accuracy - left.accuracy ||
        left.minimumScore - right.minimumScore,
    )[0];
    const holdoutLexical = scoreRetrieval(holdoutCases, (testCase) =>
      rankLexicalRecords(
        testCase.retrievalQuery ?? testCase.query,
        baseRecords,
        { minimumScore: 0.45, topK: 3 },
      ).map(({ id }) => id),
    );
    const holdoutHybrid = scoreRetrieval(holdoutCases, (testCase) => {
      const queryVector = queryVectorByCaseId.get(testCase.id);
      if (!queryVector) return [];
      return rankVectorRecords(
        queryVector,
        vectorRecords,
        {
          minimumScore: bestHybrid.minimumScore,
          minimumLexicalScore,
          topK: 3,
        },
        testCase.retrievalQuery ?? testCase.query,
      ).map(({ id }) => id);
    });
    const holdoutByLanguage = Object.fromEntries(
      [...new Set(holdoutCases.map(({ language }) => language ?? "en"))].map(
        (language) => {
          const languageCases = holdoutCases.filter(
            (testCase) => (testCase.language ?? "en") === language,
          );
          const lexicalBaseline = scoreRetrieval(languageCases, (testCase) =>
            rankLexicalRecords(
              testCase.retrievalQuery ?? testCase.query,
              baseRecords,
              { minimumScore: 0.45, topK: 3 },
            ).map(({ id }) => id),
          );
          const hybridAtSelectedThreshold = scoreRetrieval(
            languageCases,
            (testCase) => {
              const queryVector = queryVectorByCaseId.get(testCase.id);
              if (!queryVector) return [];
              return rankVectorRecords(
                queryVector,
                vectorRecords,
                {
                  minimumScore: bestHybrid.minimumScore,
                  minimumLexicalScore,
                  topK: 3,
                },
                testCase.retrievalQuery ?? testCase.query,
              ).map(({ id }) => id);
            },
          );
          return [language, { lexicalBaseline, hybridAtSelectedThreshold }];
        },
      ),
    );
    const report = {
      model: modelId,
      evaluatedAt: new Date().toISOString(),
      records: baseRecords.length,
      tuningCases: cases.length,
      holdoutCases: holdoutCases.length,
      productionChanged: false,
      methodology:
        "Top-3 evidence hit rate. Hybrid candidates must first meet the 0.45 lexical relevance floor used by the lexical baseline. The seven hybrid score thresholds are selected only on the original tuning cases. The selected threshold is then evaluated once on the separate holdout set. Non-English holdout cases are embedded in their original language and use reviewed English retrievalQuery values only for lexical overlap. Empty expected-evidence cases pass only when retrieval abstains. Hybrid score is cosine similarity plus the existing lexical overlap boost.",
      hybridLexicalEvidenceFloor: minimumLexicalScore,
      tuning: {
        lexicalBaseline: { minimumScore: 0.45, ...lexical },
        hybridThresholds: hybridByThreshold,
        selectedHybrid: bestHybrid,
      },
      holdout: {
        thresholdSelectedOn: "original retrieval fixtures only",
        lexicalBaseline: { minimumScore: 0.45, ...holdoutLexical },
        hybridAtSelectedThreshold: {
          minimumScore: bestHybrid.minimumScore,
          ...holdoutHybrid,
        },
        byLanguage: holdoutByLanguage,
      },
      recommendation:
        holdoutHybrid.accuracy > holdoutLexical.accuracy
          ? "Hybrid is a candidate for further validation because it improved the independent holdout. This small portfolio fixture is not sufficient by itself to change production retrieval."
          : "Keep lexical retrieval as production default. Gated hybrid did not outperform the independent holdout's lexical baseline.",
    };
    const reportPath = resolve(
      "outputs/retrieval-hybrid-evaluation-latest.json",
    );
    await mkdir(resolve("outputs"), { recursive: true });
    await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
    console.info(`Retrieval comparison report: ${reportPath}`);
    console.info(
      JSON.stringify({
        tuningSelectedHybrid: bestHybrid,
        holdoutLexicalBaseline: report.holdout.lexicalBaseline,
        holdoutHybrid: report.holdout.hybridAtSelectedThreshold,
        reportPath,
      }),
    );

    expect(lexical.total).toBe(cases.length);
    expect(holdoutLexical.total).toBe(holdoutCases.length);
    expect(holdoutHybrid.total).toBe(holdoutCases.length);
    expect(Object.keys(holdoutByLanguage)).toHaveLength(7);
    expect(bestHybrid).toBeDefined();
  }, 120_000);
});
