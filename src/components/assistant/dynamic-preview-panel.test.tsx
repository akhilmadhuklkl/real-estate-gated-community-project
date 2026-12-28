import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { resolveAssistantPreview } from "../../lib/assistant-preview";
import { LEAD_DRAFT_STORAGE_KEY } from "../../lib/lead-qualification";

import { DynamicPreviewPanel } from "./dynamic-preview-panel";

const evidenceIds = ["chk-source-one"];
const allowedEvidenceIds = new Set(evidenceIds);

describe("DynamicPreviewPanel", () => {
  beforeEach(() => sessionStorage.clear());
  afterEach(cleanup);
  it.each([
    [
      "villa",
      { kind: "villa", evidenceIds, villaId: "villa-courtyard-01" },
      "Villa details",
    ],
    [
      "floor plan",
      {
        kind: "floor-plan",
        evidenceIds,
        villaId: "villa-courtyard-01",
        mediaIds: ["ground-floor-plan", "first-floor-plan"],
      },
      "Floor plans",
    ],
    [
      "gallery",
      { kind: "gallery", evidenceIds, mediaIds: ["villa-elevation"] },
      "Project gallery",
    ],
    [
      "location",
      {
        kind: "map",
        evidenceIds,
        landmarkIds: ["landmark-multi-speciality-hospital"],
      },
      "Location details",
    ],
    [
      "contact",
      { kind: "contact", evidenceIds, channels: ["call", "email"] },
      "Contact options",
    ],
    [
      "document",
      {
        kind: "document",
        evidenceIds,
        documentId: "document-meadowlyn-concept",
        page: 7,
      },
      "Project document",
    ],
    [
      "recommendation",
      {
        kind: "recommendation",
        evidenceIds,
        villaIds: ["villa-courtyard-01"],
        preferences: {
          householdSize: null,
          minBedrooms: 3,
          minAreaSqFt: 2000,
          maxAreaSqFt: null,
          preferredLevels: null,
          requestedFeatures: [],
          budgetMentioned: false,
          availabilityRequested: false,
        },
      },
      "Villa recommendation",
    ],
    [
      "enquiry summary",
      {
        kind: "enquiry-summary",
        evidenceIds,
        conversation: "Please arrange a site visit on 2026-11-12 morning",
      },
      "Enquiry summary",
    ],
  ])("renders the trusted %s component", (_, selection, label) => {
    const preview = resolveAssistantPreview(selection, allowedEvidenceIds);
    render(<DynamicPreviewPanel preview={preview} />);
    expect(screen.getByRole("region", { name: label })).toBeInTheDocument();
  });

  it("renders the no-contact state in fictional portfolio mode", () => {
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "+1 555 0100";
    try {
      const preview = resolveAssistantPreview(
        { kind: "contact", evidenceIds, channels: ["whatsapp", "email"] },
        allowedEvidenceIds,
      );
      render(<DynamicPreviewPanel preview={preview} />);

      expect(screen.getByRole("status")).toHaveTextContent(
        "No whatsapp or email contact destination is configured for this portfolio demo",
      );
    } finally {
      delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    }
  });

  it("shows location qualification and withholds directions for fictional coordinates", () => {
    const preview = resolveAssistantPreview(
      {
        kind: "map",
        evidenceIds,
        landmarkIds: ["landmark-multi-speciality-hospital"],
      },
      allowedEvidenceIds,
    );
    render(<DynamicPreviewPanel preview={preview} />);

    expect(
      screen.getByText(/fictional demonstration data/i),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Open directions" })).toBeNull();
  });

  it("displays the qualification note for every shown gallery item", () => {
    const preview = resolveAssistantPreview(
      { kind: "gallery", evidenceIds, mediaIds: ["villa-elevation"] },
      allowedEvidenceIds,
    );
    render(<DynamicPreviewPanel preview={preview} />);

    expect(
      screen.getByText(/finishes and built outcome require confirmation/i),
    ).toBeInTheDocument();
  });

  it("stores only the reviewed non-sensitive draft after explicit continuation", () => {
    const preview = resolveAssistantPreview(
      {
        kind: "enquiry-summary",
        evidenceIds,
        conversation:
          "Arrange a site visit on 2026-11-12 morning. Call +91 90000 00000.",
      },
      allowedEvidenceIds,
    );
    render(<DynamicPreviewPanel preview={preview} />);
    const notes = screen.getByLabelText("Relevant context");
    expect((notes as HTMLTextAreaElement).value).not.toContain("90000");
    fireEvent.change(notes, {
      target: { value: "Interested in a morning visit." },
    });
    fireEvent.click(
      screen.getByRole("link", { name: /continue to enquiry form/i }),
    );
    const stored = sessionStorage.getItem(LEAD_DRAFT_STORAGE_KEY);
    expect(stored).not.toBeNull();
    expect(JSON.parse(stored ?? "{}")).toMatchObject({
      intent: "site-visit",
      preferredDate: "2026-11-12",
      timeWindow: "morning",
      message: "Interested in a morning visit.",
      handoffRoute: "visit",
    });
  });

  it("lets the user clear the prepared summary", () => {
    const preview = resolveAssistantPreview(
      {
        kind: "enquiry-summary",
        evidenceIds,
        conversation: "Please call me back about the villa",
      },
      allowedEvidenceIds,
    );
    render(<DynamicPreviewPanel preview={preview} />);
    fireEvent.click(screen.getByRole("button", { name: "Clear summary" }));
    expect(screen.getByRole("status")).toHaveTextContent("Summary cleared");
    expect(screen.getByLabelText("Relevant context")).toHaveValue("");
    expect(sessionStorage.getItem(LEAD_DRAFT_STORAGE_KEY)).toBeNull();
  });

  it("labels enquiry routing as a local demo and lets the user correct the draft", () => {
    const preview = resolveAssistantPreview(
      {
        kind: "enquiry-summary",
        evidenceIds,
        conversation: "Please arrange a site visit",
      },
      allowedEvidenceIds,
    );
    render(<DynamicPreviewPanel preview={preview} />);
    const route = screen.getByRole("article", {
      name: "Demo routing preview",
    });
    expect(route).toHaveTextContent("Visit coordination");
    expect(route).toHaveTextContent("No real recipient is configured");
    expect(route).toHaveTextContent("Message stateDraft only");
    expect(route).toHaveTextContent("Visit stateNot booked");

    fireEvent.change(screen.getByRole("combobox", { name: "Handoff route" }), {
      target: { value: "architecture" },
    });
    expect(
      screen.getByRole("heading", { name: "Architecture question" }),
    ).toBeInTheDocument();
    expect(route).toHaveTextContent("No real recipient is configured");
  });
});
