import evaluationCases from "../../content/data/assistant-retrieval-evaluation.json";
import holdoutCases from "../../content/data/assistant-retrieval-holdout.json";
import regressionCases from "../../content/data/assistant-retrieval-regression.json";
import { describe, expect, it } from "vitest";

import { buildPortfolioKnowledgeRecords } from "./portfolio-knowledge";
import { evaluateRetrieval } from "./retrieval-evaluation";

describe("portfolio retrieval evaluation", () => {
  it("finds expected evidence and abstains when the portfolio has no answer", () => {
    const records = buildPortfolioKnowledgeRecords();
    const results = evaluateRetrieval(records, evaluationCases);
    const failures = results.filter(({ passed }) => !passed);

    expect(failures).toEqual([]);
    expect(results).toHaveLength(evaluationCases.length);
  });

  it("fails the case when its expected evidence is below the retrieval threshold", () => {
    const records = buildPortfolioKnowledgeRecords();
    const results = evaluateRetrieval(records, [evaluationCases[0]], {
      minimumScore: 1.01,
    });

    expect(results[0].passed).toBe(false);
    expect(results[0].retrievedEvidenceIds).toEqual([]);
  });

  it("keeps the three previously missed regression cases retrievable", () => {
    const records = buildPortfolioKnowledgeRecords();
    const results = evaluateRetrieval(records, regressionCases, {
      minimumScore: 0.45,
      topK: 3,
    });
    const evidenceIds = new Set(records.map(({ id }) => id));

    expect(results).toHaveLength(regressionCases.length);
    expect(new Set(regressionCases.map(({ id }) => id)).size).toBe(
      regressionCases.length,
    );
    expect(
      regressionCases
        .flatMap(({ expectedEvidenceIds }) => expectedEvidenceIds)
        .every((id) => evidenceIds.has(id)),
    ).toBe(true);
    expect(results.every(({ passed }) => passed)).toBe(true);
  });

  it("records a fresh holdout baseline at the production threshold", () => {
    const records = buildPortfolioKnowledgeRecords();
    const results = evaluateRetrieval(records, holdoutCases, {
      minimumScore: 0.45,
      topK: 3,
    });
    const failures = results
      .filter(({ passed }) => !passed)
      .map(({ id }) => id);

    expect(results).toHaveLength(holdoutCases.length);
    expect(results.filter(({ passed }) => passed)).toHaveLength(6);
    expect(failures).toEqual([
      "holdout-visitor-vehicle-parking",
      "holdout-landscape-irrigation",
    ]);
  });
});
