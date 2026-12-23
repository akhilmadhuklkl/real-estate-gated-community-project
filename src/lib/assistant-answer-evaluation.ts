import {
  createAssistantService,
  type AssistantAnswer,
  type AssistantRequest,
} from "./assistant-service";
import type { RetrievalMatch } from "./vector-retrieval";

export type AssistantAnswerEvaluationCase = {
  id: string;
  request: AssistantRequest;
  retrievedEvidenceIds: string[];
  generatedAnswer?: string;
  generatorFailure?: boolean;
  expectedStatus: AssistantAnswer["status"];
  expectedPolicyReason: AssistantAnswer["policy"]["reason"];
  expectedHumanHandoff: boolean;
  expectedCitationEvidenceIds: string[];
  expectedGeneratorCalls?: number;
  requiredAnswerFragments?: string[];
  forbiddenAnswerFragments?: string[];
};

export type AssistantAnswerEvaluationResult = {
  caseId: string;
  answer: AssistantAnswer;
  generatorCalls: number;
};

export async function runAssistantAnswerEvaluationCase(
  testCase: AssistantAnswerEvaluationCase,
  records: RetrievalMatch[],
): Promise<AssistantAnswerEvaluationResult> {
  const evidenceById = new Map(records.map((record) => [record.id, record]));
  let generatorCalls = 0;
  const service = createAssistantService({
    model: "offline-evaluation-fixture",
    retrieve: async () =>
      testCase.retrievedEvidenceIds.map((id) => {
        const record = evidenceById.get(id);
        if (!record) throw new Error(`Unknown evaluation evidence ID: ${id}`);
        return record;
      }),
    generate: async () => {
      generatorCalls += 1;
      if (testCase.generatorFailure) {
        throw new Error("Simulated model provider failure.");
      }
      return testCase.generatedAnswer ?? "";
    },
  });

  const answer = await service(testCase.request);
  return {
    caseId: testCase.id,
    answer,
    generatorCalls,
  };
}
