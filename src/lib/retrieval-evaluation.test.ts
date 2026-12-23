import evaluationCases from "../../content/data/assistant-retrieval-evaluation.json";
import { describe, expect, it } from "vitest";

import { buildPortfolioKnowledgeRecords } from "./portfolio-knowledge";
import { evaluateRetrieval } from "./retrieval-evaluation";

describe("portfolio retrieval evaluation", () => {
  it("finds expected evidence and abstains when the portfolio has no answer", () => {
    const records = buildPortfolioKnowledgeRecords("2026-11-01T00:00:00.000Z");
    const results = evaluateRetrieval(records, evaluationCases);
    const failures = results.filter(({ passed }) => !passed);

    expect(failures).toEqual([]);
    expect(results).toHaveLength(evaluationCases.length);
  });

  it("fails the case when its expected evidence is below the retrieval threshold", () => {
    const records = buildPortfolioKnowledgeRecords("2026-11-01T00:00:00.000Z");
    const results = evaluateRetrieval(records, [evaluationCases[0]], {
      minimumScore: 1.01,
    });

    expect(results[0].passed).toBe(false);
    expect(results[0].retrievedEvidenceIds).toEqual([]);
  });
});
