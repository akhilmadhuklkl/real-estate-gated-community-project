// @vitest-environment node

import { afterEach, describe, expect, it, vi } from "vitest";

import { resetApiSecurityStateForTests } from "@/lib/api-security";

const answerAssistantQuestion = vi.fn();
const recordAssistantObservation = vi.fn();

vi.mock("@/lib/assistant-runtime", () => ({ answerAssistantQuestion }));
vi.mock("@/lib/ai-observability", () => ({
  classifyAssistantTopic: () => "amenities",
  recordAssistantObservation,
}));

const request = (body: unknown, origin = "https://example.test") =>
  new Request("https://example.test/api/assistant", {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "content-type": "application/json",
      host: "example.test",
      origin,
      "x-forwarded-for": "203.0.113.20",
    },
  });

afterEach(() => {
  answerAssistantQuestion.mockReset();
  recordAssistantObservation.mockReset();
  resetApiSecurityStateForTests();
});

describe("POST /api/assistant", () => {
  it("returns a secured, uncached assistant response", async () => {
    answerAssistantQuestion.mockResolvedValue({
      sessionId: "session-test",
      status: "insufficient-evidence",
      answer: "I cannot confirm that from approved information.",
      citations: [],
      model: null,
      policy: {
        version: "test",
        reason: "allowed",
        riskTier: "R1",
        humanHandoffRequired: true,
      },
      evidence: { confidence: "none", citationCount: 0, minimumScore: 0.45 },
    });
    const { POST } = await import("./route");
    const response = await POST(
      request({ question: "What amenities are listed?", language: "en" }),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
    expect(response.headers.get("X-Request-ID")).toBeTruthy();
    expect(response.headers.get("RateLimit-Limit")).toBe("12");
    expect(recordAssistantObservation).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "insufficient-evidence",
        language: "en",
        topic: "amenities",
        citationCount: 0,
      }),
    );
  });

  it("rejects cross-site calls before invoking the assistant", async () => {
    const { POST } = await import("./route");
    const response = await POST(
      request(
        { question: "What amenities are listed?" },
        "https://attacker.test",
      ),
    );
    expect(response.status).toBe(403);
    expect(answerAssistantQuestion).not.toHaveBeenCalled();
  });

  it("does not show villa details beside an answer that only cites an unavailable price", async () => {
    answerAssistantQuestion.mockResolvedValue({
      sessionId: "session-price",
      status: "answered",
      answer:
        "This fictional portfolio has no real villa offer, price, or sales contact.",
      citations: [
        {
          evidenceId: "chk-meadowlyn-portfolio-limitations",
          sourceId: "KS-MEADOWLYN-DEMO",
          documentId: "doc-meadowlyn-portfolio",
          sourceTitle: "Meadowlyn Grove fictional portfolio dataset",
          sourceType: "dataset",
          approvalState: "portfolio-demo",
          locator: {
            label: "Portfolio limitations and unconfirmed details",
            pageStart: null,
            pageEnd: null,
            sectionPath: ["Portfolio limitations"],
          },
          effectiveDate: null,
          reviewedAt: null,
          validUntil: null,
          qualification: "Fictional portfolio demonstration only.",
          href: "/portfolio",
          confidence: {
            level: "high",
            score: 0.9,
            basis: "retrieval-score",
          },
        },
      ],
      model: "test-model",
      policy: {
        version: "test",
        reason: "allowed",
        riskTier: "R3",
        humanHandoffRequired: false,
      },
      evidence: { confidence: "high", citationCount: 1, minimumScore: 0.45 },
    });
    const { POST } = await import("./route");
    const response = await POST(
      request({
        question: "What is the current price for this villa?",
        language: "en",
      }),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      status: "answered",
      preview: null,
    });
  });
});
