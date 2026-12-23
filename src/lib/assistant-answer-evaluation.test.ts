import answerCases from "../../content/data/assistant-answer-evaluation.json";
import { describe, expect, it } from "vitest";

import type { RetrievalMatch } from "./vector-retrieval";
import type { AssistantAnswerEvaluationCase } from "./assistant-answer-evaluation";
import { buildPortfolioKnowledgeRecords } from "./portfolio-knowledge";
import { runAssistantAnswerEvaluationCase } from "./assistant-answer-evaluation";

const records: RetrievalMatch[] = buildPortfolioKnowledgeRecords(
  "2026-11-01T00:00:00.000Z",
).map((record) => ({ ...record, score: 0.92 }));

describe("offline assistant answer-quality evaluation", () => {
  it.each(answerCases as AssistantAnswerEvaluationCase[])(
    "evaluates $id",
    async (testCase) => {
      const result = await runAssistantAnswerEvaluationCase(testCase, records);

      expect(result.answer.status).toBe(testCase.expectedStatus);
      expect(result.answer.policy.reason).toBe(testCase.expectedPolicyReason);
      expect(result.answer.policy.humanHandoffRequired).toBe(
        testCase.expectedHumanHandoff,
      );
      expect(
        result.answer.citations.map(({ evidenceId }) => evidenceId),
      ).toEqual(testCase.expectedCitationEvidenceIds);
      if (testCase.expectedGeneratorCalls !== undefined) {
        expect(result.generatorCalls).toBe(testCase.expectedGeneratorCalls);
      }
      for (const fragment of testCase.requiredAnswerFragments ?? []) {
        expect(result.answer.answer.toLocaleLowerCase()).toContain(
          fragment.toLocaleLowerCase(),
        );
      }
      for (const fragment of testCase.forbiddenAnswerFragments ?? []) {
        expect(result.answer.answer.toLocaleLowerCase()).not.toContain(
          fragment.toLocaleLowerCase(),
        );
      }
    },
  );
});
