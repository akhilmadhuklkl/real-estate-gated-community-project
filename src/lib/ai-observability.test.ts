import { afterEach, describe, expect, it, vi } from "vitest";

import {
  classifyAssistantTopic,
  recordAssistantObservation,
  recordFeedbackObservation,
} from "./ai-observability";

afterEach(() => {
  vi.restoreAllMocks();
  delete process.env.AI_INPUT_COST_USD_PER_MILLION_TOKENS;
  delete process.env.AI_OUTPUT_COST_USD_PER_MILLION_TOKENS;
});

describe("AI observability", () => {
  it("classifies questions into a bounded topic without retaining the text", () => {
    expect(classifyAssistantTopic("How far is the nearest hospital?")).toBe(
      "location",
    );
    expect(classifyAssistantTopic("Can I arrange a visit tomorrow?")).toBe(
      "site-visit",
    );
    expect(classifyAssistantTopic("Something outside the catalogue")).toBe(
      "other",
    );
  });

  it("writes bounded privacy-safe metrics without question or answer text", () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);
    recordAssistantObservation({
      durationMs: 124.6,
      status: "insufficient-evidence",
      language: "en",
      topic: "villa",
      riskTier: "R1",
      policyReason: "allowed",
      humanHandoffRequired: true,
      previewKind: "none",
      citationCount: 0,
      inputCharacters: 40,
      outputCharacters: 80,
      modelUsed: false,
    });

    const entries = info.mock.calls.map(
      (call) => JSON.parse(String(call[0])) as Record<string, unknown>,
    );
    expect(entries).toContainEqual(
      expect.objectContaining({
        type: "ai-observability",
        event: "metric",
        name: "thalivoryn.ai.requests",
        value: 1,
      }),
    );
    expect(entries).toContainEqual(
      expect.objectContaining({ name: "thalivoryn.ai.unanswered", value: 1 }),
    );
    expect(entries).toContainEqual(
      expect.objectContaining({ name: "thalivoryn.ai.handoffs", value: 1 }),
    );
    const output = info.mock.calls.map(([value]) => String(value)).join("\n");
    expect(output).toContain('"event":"assistant-request"');
    expect(output).not.toContain("question");
    expect(output).not.toMatch(/"answer"\s*:/);
    expect(output).not.toContain("requestId");
  });

  it("emits a cost sample only when local rates are configured", () => {
    process.env.AI_INPUT_COST_USD_PER_MILLION_TOKENS = "1";
    process.env.AI_OUTPUT_COST_USD_PER_MILLION_TOKENS = "2";
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);
    recordAssistantObservation({
      durationMs: 10,
      status: "answered",
      language: "en",
      topic: "amenities",
      riskTier: "R0",
      policyReason: "allowed",
      humanHandoffRequired: false,
      previewKind: "gallery",
      citationCount: 1,
      inputCharacters: 400,
      outputCharacters: 800,
      modelUsed: true,
    });
    const entries = info.mock.calls.map(
      (call) => JSON.parse(String(call[0])) as Record<string, unknown>,
    );
    expect(entries).toContainEqual(
      expect.objectContaining({
        name: "thalivoryn.ai.estimated_cost_usd",
        value: 0.0005,
      }),
    );
  });

  it("records feedback without conversation content or identifiers", () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);
    recordFeedbackObservation({
      rating: "helpful",
      language: "ml",
      answerStatus: "answered",
      riskTier: "R0",
      previewKind: "map",
    });
    const output = info.mock.calls.map(([value]) => String(value)).join("\n");
    expect(output).toContain('"name":"thalivoryn.ai.feedback"');
    expect(output).not.toContain("session");
    expect(output).not.toContain("message");
  });
});
