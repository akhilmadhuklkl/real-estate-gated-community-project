import {
  rankLexicalRecords,
  type RetrievalMatch,
  type VectorRecord,
} from "./vector-retrieval";
import type { AssistantLanguage } from "./assistant-language";

export type RetrievalEvaluationCase = {
  id: string;
  query: string;
  language?: AssistantLanguage;
  /** Optional reviewed translation fixture used to test retrieval independently. */
  retrievalQuery?: string;
  expectedEvidenceIds: string[];
};

export type RetrievalEvaluationResult = {
  id: string;
  query: string;
  expectedEvidenceIds: string[];
  retrievedEvidenceIds: string[];
  passed: boolean;
};

export function evaluateRetrieval(
  records: VectorRecord[],
  cases: RetrievalEvaluationCase[],
  options: { minimumScore?: number; topK?: number } = {},
): RetrievalEvaluationResult[] {
  const minimumScore = options.minimumScore ?? 0.45;
  const topK = options.topK ?? 3;

  return cases.map((testCase) => {
    const matches: RetrievalMatch[] = rankLexicalRecords(
      testCase.retrievalQuery ?? testCase.query,
      records,
      { minimumScore, topK },
    );
    const retrievedEvidenceIds = matches.map(({ id }) => id);
    return {
      ...testCase,
      retrievedEvidenceIds,
      passed:
        testCase.expectedEvidenceIds.length === 0
          ? retrievedEvidenceIds.length === 0
          : testCase.expectedEvidenceIds.some((id) =>
              retrievedEvidenceIds.includes(id),
            ),
    };
  });
}
