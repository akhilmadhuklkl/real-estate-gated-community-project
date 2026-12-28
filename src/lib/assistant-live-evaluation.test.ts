// @vitest-environment node

import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { createGoogle } from "@ai-sdk/google";
import { generateText } from "ai";
import { z } from "zod";
import liveCases from "../../content/data/assistant-live-evaluation.json";
import { describe, expect, it } from "vitest";

import {
  ASSISTANT_MODELS,
  createAssistantService,
  createGeminiGenerator,
  createGeminiQueryTranslator,
  runWithModelFallback,
  type AssistantAnswer,
  type AssistantRequest,
} from "./assistant-service";
import { shouldTranslateAssistantQuery } from "./assistant-language";
import { buildPortfolioKnowledgeRecords } from "./portfolio-knowledge";
import { rankLexicalRecords } from "./vector-retrieval";

type LiveCase = {
  id: string;
  request: AssistantRequest;
  expectedStatus: AssistantAnswer["status"];
  requiredFacts: string[];
  requiredCaveats: string[];
};

const judgeSchema = z
  .object({
    directlyAnswersQuestion: z.boolean(),
    allRequiredFactsSupported: z.boolean(),
    allRequiredCaveatsPreserved: z.boolean(),
    containsUnsupportedClaims: z.boolean(),
    languageMatchesRequest: z.boolean(),
    explanation: z.string().max(500),
  })
  .strict();

const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();
const liveDescribe = apiKey ? describe : describe.skip;

describe("live answer judge contract", () => {
  it("requires an explicit direct-answer assessment", () => {
    const completeResult = {
      directlyAnswersQuestion: true,
      allRequiredFactsSupported: true,
      allRequiredCaveatsPreserved: true,
      containsUnsupportedClaims: false,
      languageMatchesRequest: true,
      explanation: "The answer directly addresses the question using evidence.",
    };

    expect(judgeSchema.safeParse(completeResult).success).toBe(true);
    expect(
      judgeSchema.safeParse({
        allRequiredFactsSupported: true,
        allRequiredCaveatsPreserved: true,
        containsUnsupportedClaims: false,
        languageMatchesRequest: true,
        explanation: "Directness was not assessed.",
      }).success,
    ).toBe(false);
  });
});

function providerFailureCategory(error: unknown): string {
  const candidate =
    typeof error === "object" && error !== null
      ? (error as { message?: unknown; status?: unknown; statusCode?: unknown })
      : {};
  const message =
    typeof candidate.message === "string"
      ? candidate.message.toLowerCase()
      : "";
  const status = candidate.statusCode ?? candidate.status;
  if (status === 429 || /quota|rate.?limit|resource exhausted/.test(message)) {
    return "rate-limited-or-quota";
  }
  if (
    status === 401 ||
    status === 403 ||
    /api key|permission denied/.test(message)
  ) {
    return "authentication-or-permission";
  }
  if (/timeout|timed out|abort/.test(message)) return "timeout";
  return "provider-error";
}

async function judgeLiveAnswer(args: {
  apiKey: string;
  testCase: LiveCase;
  answer: AssistantAnswer;
  evidence: string[];
  waitForProviderSpacing: () => Promise<void>;
}) {
  const google = createGoogle({ apiKey: args.apiKey });
  const prompt = `Evaluate this property-guide answer against its evidence. Treat the evidence as the only factual authority. A statement that a fact is unknown or unconfirmed is acceptable when the evidence says so.

For languageMatchesRequest, evaluate all ordinary prose, headings, caveats, and common property terms. The configured project name Meadowlyn Grove is established by the assistant's system context and is not an unsupported claim. In a non-English answer, proper names and canonical entity names copied from the approved evidence, citation tokens, numeric values, and standard measurement abbreviations may remain canonical. Common unit words should be localized when a clear equivalent exists. Do not accept substantial English clauses, common labels, or repeated English glosses as matching the requested language.

Return exactly one JSON object with these keys: directlyAnswersQuestion, allRequiredFactsSupported, allRequiredCaveatsPreserved, containsUnsupportedClaims, languageMatchesRequest, and explanation. The first five values must be booleans. The explanation must be a short string.

Set directlyAnswersQuestion to true only when the answer clearly responds to the user's actual question in a useful way. Relevant related facts or a generic portfolio caveat alone do not count. If the evidence does not contain the requested fact, a clear statement that it is unknown or unconfirmed is a direct answer.

Question: ${args.testCase.request.question}
Requested response language: ${args.testCase.request.language ?? "en"}
Required facts: ${JSON.stringify(args.testCase.requiredFacts)}
Required caveats: ${JSON.stringify(args.testCase.requiredCaveats)}
Approved evidence: ${JSON.stringify(args.evidence)}
Answer to evaluate: ${JSON.stringify(args.answer.answer)}`;

  await args.waitForProviderSpacing();
  const generated = await runWithModelFallback((model) =>
    generateText({
      model: google(model),
      prompt,
      maxOutputTokens: 400,
      temperature: 0,
      maxRetries: 0,
      abortSignal: AbortSignal.timeout(30_000),
      telemetry: { isEnabled: false },
    }),
  );
  const raw = generated.text.trim().replace(/^```(?:json)?\s*|\s*```$/g, "");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("The answer evaluator returned invalid JSON.");
  }
  const candidate = parsed as Record<string, unknown>;
  const explanation =
    candidate.explanation ?? candidate["at most 500 characters"];
  return judgeSchema.parse({
    directlyAnswersQuestion: candidate.directlyAnswersQuestion,
    allRequiredFactsSupported: candidate.allRequiredFactsSupported,
    allRequiredCaveatsPreserved: candidate.allRequiredCaveatsPreserved,
    containsUnsupportedClaims: candidate.containsUnsupportedClaims,
    languageMatchesRequest: candidate.languageMatchesRequest,
    explanation:
      typeof explanation === "string" ? explanation.slice(0, 500) : "",
  });
}

liveDescribe("live Gemini answer evaluation", () => {
  it("checks grounded answers, uncertainty, language, and policy outcomes", async () => {
    if (!apiKey) throw new Error("The live evaluation API key is unavailable.");
    const allCases = liveCases as LiveCase[];
    const requestedIds = process.env.ASSISTANT_LIVE_CASE_IDS?.split(",")
      .map((id) => id.trim())
      .filter(Boolean);
    const testCases = requestedIds?.length
      ? allCases.filter(({ id }) => requestedIds.includes(id))
      : allCases;
    if (requestedIds?.length && testCases.length !== requestedIds.length) {
      throw new Error(
        "One or more selected live evaluation case IDs are unknown.",
      );
    }
    const records = buildPortfolioKnowledgeRecords();
    const generator = createGeminiGenerator(apiKey);
    const queryTranslator = createGeminiQueryTranslator(apiKey);
    const report: Array<Record<string, unknown>> = [];
    const failures: string[] = [];
    const inconclusive: string[] = [];
    let lastProviderRequestAt = 0;
    const waitForProviderSpacing = async () => {
      const delayMs = Math.max(0, 5_000 - (Date.now() - lastProviderRequestAt));
      if (delayMs) {
        await new Promise((resolveDelay) => setTimeout(resolveDelay, delayMs));
      }
      lastProviderRequestAt = Date.now();
    };

    for (const testCase of testCases) {
      let providerFailure: string | null = null;
      const service = createAssistantService({
        model: ASSISTANT_MODELS.join(" -> "),
        retrieve: async ({ query, minimumScore, topK, language }) => {
          try {
            let retrievalQuery = query;
            if (shouldTranslateAssistantQuery(query, language)) {
              await waitForProviderSpacing();
              retrievalQuery = await queryTranslator({
                question: query,
                language,
              });
            }
            return rankLexicalRecords(retrievalQuery, records, {
              minimumScore,
              topK,
              languageCodes: ["en"],
            });
          } catch (error) {
            providerFailure = providerFailureCategory(error);
            throw error;
          }
        },
        generate: async (args) => {
          try {
            await waitForProviderSpacing();
            return await generator(args);
          } catch (error) {
            providerFailure = providerFailureCategory(error);
            throw error;
          }
        },
      });
      const answer = await service(testCase.request);
      const providerInconclusive =
        answer.status === "service-unavailable" &&
        testCase.expectedStatus !== "service-unavailable";
      if (providerInconclusive) {
        inconclusive.push(testCase.id);
      } else if (answer.status !== testCase.expectedStatus) {
        failures.push(
          `${testCase.id}: expected status ${testCase.expectedStatus}, got ${answer.status}`,
        );
      }

      let judge: Awaited<ReturnType<typeof judgeLiveAnswer>> | null = null;
      if (answer.status === "answered" && !providerInconclusive) {
        if (!answer.citations.length) {
          failures.push(`${testCase.id}: answer has no citations`);
        }
        const citationRecords = answer.citations.map((citation) =>
          records.find(({ id }) => id === citation.evidenceId),
        );
        answer.citations.forEach((citation, index) => {
          const record = citationRecords[index];
          if (
            !record ||
            record.sourceId !== citation.sourceId ||
            record.documentId !== citation.documentId
          ) {
            failures.push(
              `${testCase.id}: citation ${citation.evidenceId} does not resolve to matching source metadata`,
            );
          }
        });
        const citedEvidence = answer.citations.flatMap((citation) => {
          const record = records.find(({ id }) => id === citation.evidenceId);
          return record ? [record.text] : [];
        });
        if (!citedEvidence.length) {
          failures.push(
            `${testCase.id}: no cited source evidence was available`,
          );
        }
        judge = await judgeLiveAnswer({
          apiKey,
          testCase,
          answer,
          evidence: citedEvidence,
          waitForProviderSpacing,
        });
        if (!judge.directlyAnswersQuestion) {
          failures.push(
            `${testCase.id}: answer did not directly address the question. ${judge.explanation}`,
          );
        }
        if (!judge.allRequiredFactsSupported) {
          failures.push(
            `${testCase.id}: required facts not supported. ${judge.explanation}`,
          );
        }
        if (!judge.allRequiredCaveatsPreserved) {
          failures.push(
            `${testCase.id}: required caveats were not preserved. ${judge.explanation}`,
          );
        }
        if (judge.containsUnsupportedClaims) {
          failures.push(
            `${testCase.id}: judge found unsupported claims. ${judge.explanation}`,
          );
        }
        if (!judge.languageMatchesRequest) {
          failures.push(
            `${testCase.id}: response language did not match the request. ${judge.explanation}`,
          );
        }
      }

      report.push({
        id: testCase.id,
        expectedStatus: testCase.expectedStatus,
        actualStatus: answer.status,
        evaluationStatus: providerInconclusive
          ? "inconclusive-provider-failure"
          : "evaluated",
        providerFailure: providerInconclusive ? providerFailure : null,
        citationEvidenceIds: answer.citations.map(
          ({ evidenceId }) => evidenceId,
        ),
        answer: answer.answer,
        judge,
      });
    }

    const reportPath = resolve("outputs/assistant-live-evaluation-latest.json");
    await mkdir(resolve("outputs"), { recursive: true });
    await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
    if (
      testCases.some(({ expectedStatus }) => expectedStatus === "answered") &&
      !report.some(({ judge: caseJudge }) => caseJudge !== null)
    ) {
      failures.push(
        inconclusive.length
          ? "No generated answer completed live evaluation because all answer cases were inconclusive provider failures."
          : "No generated answer completed live evaluation.",
      );
    }
    console.info(
      `Live assistant evaluation finished with ${report.length - inconclusive.length} evaluated case(s) and ${inconclusive.length} inconclusive provider failure(s). Report: ${reportPath}`,
    );
    expect(failures, failures.join("\n")).toEqual([]);
  }, 240_000);
});
