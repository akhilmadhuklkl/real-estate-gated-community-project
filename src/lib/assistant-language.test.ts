import { describe, expect, it } from "vitest";
import liveCases from "../../content/data/assistant-live-evaluation.json";

import {
  assistantLanguageOptions,
  containsUnexpectedAssistantScript,
  detectAssistantLanguage,
  languageUnavailableMessage,
  resolveAssistantLanguage,
  shouldTranslateAssistantQuery,
  targetLanguageInstruction,
} from "./assistant-language";

describe("assistant language support", () => {
  it("detects supported scripts and language names", () => {
    expect(detectAssistantLanguage("വില്ല വിവരങ്ങൾ")).toBe("ml");
    expect(detectAssistantLanguage("विला की जानकारी")).toBe("hi");
    expect(detectAssistantLanguage("معلومات الفيلا")).toBe("ar");
    expect(detectAssistantLanguage("విల్లా వివరాలు")).toBe("te");
    expect(detectAssistantLanguage("வில்லா விவரங்கள்")).toBe("ta");
    expect(detectAssistantLanguage("ವಿಲ್ಲಾ ವಿವರಗಳು")).toBe("kn");
    expect(detectAssistantLanguage("Please answer in Malayalam")).toBe("ml");
    expect(detectAssistantLanguage("Tell me about the villas")).toBeNull();
  });

  it("detects foreign scripts inside an otherwise localized answer", () => {
    expect(
      containsUnexpectedAssistantScript(
        "విస్తీర్ణం 2 স্তরের জুড়ে 2,800 చదరపు అడుగులు",
        "te",
      ),
    ).toBe(true);
    expect(
      containsUnexpectedAssistantScript(
        "ವಿಸ್ತೀರ್ಣ 2,800 ಚದರ ಅಡಿ [E1] The Courtyard Villa",
        "kn",
      ),
    ).toBe(false);
  });

  it("honours an explicit approved language selection", () => {
    expect(
      resolveAssistantLanguage("Tell me about villas", "hi"),
    ).toMatchObject({
      code: "hi",
      direction: "ltr",
      approvalState: "approved",
      reviewer: "AKHIL",
    });
  });

  it("translates non-English scripts and transliteration before retrieval", () => {
    expect(
      shouldTranslateAssistantQuery("Where is Meadowlyn Grove?", "ml"),
    ).toBe(true);
    expect(
      shouldTranslateAssistantQuery("ഗ്ലിറ്റ്സ് പ്രൈഡ് എവിടെയാണ്?", "ml"),
    ).toBe(true);
    expect(
      shouldTranslateAssistantQuery("ഗ്ലിറ്റ്സ് പ്രൈഡ് എവിടെയാണ്?", "en"),
    ).toBe(false);
    expect(shouldTranslateAssistantQuery("villa evide aanu?", "ml")).toBe(true);
    expect(
      shouldTranslateAssistantQuery("Please answer in English", "ml"),
    ).toBe(false);
  });

  it("marks all seven languages approved and Arabic right-to-left", () => {
    expect(assistantLanguageOptions).toHaveLength(7);
    expect(
      assistantLanguageOptions.every(
        ({ approvalState, reviewer }) =>
          approvalState === "approved" && reviewer === "AKHIL",
      ),
    ).toBe(true);
    expect(
      assistantLanguageOptions.find(({ code }) => code === "en")?.approvalState,
    ).toBe("approved");
    expect(
      assistantLanguageOptions.find(({ code }) => code === "ar")?.direction,
    ).toBe("rtl");
  });

  it("keeps a grounded live-answer evaluation case for every approved language", () => {
    const evaluatedLanguages = new Set(
      liveCases
        .filter(({ expectedStatus }) => expectedStatus === "answered")
        .map(({ request }) => request.language ?? "en"),
    );

    for (const { code } of assistantLanguageOptions) {
      expect(
        evaluatedLanguages,
        `${code} needs an answered evaluation case`,
      ).toContain(code);
    }
  });

  it("builds a distinct target-language instruction for every approved language", () => {
    for (const { code, label, nativeLabel } of assistantLanguageOptions) {
      const instruction = targetLanguageInstruction(code);

      if (code === "en") {
        expect(instruction).toBe("Answer in English.");
      } else {
        expect(instruction).toContain(
          `Answer entirely in ${label} (${nativeLabel})`,
        );
        expect(instruction).toContain(
          `Use the native script for ${label} prose`,
        );
        expect(instruction).toContain("Do not translate an unsupported claim");
      }
    }
  });

  it("localizes ordinary property terms while preserving names and values", () => {
    const instruction = targetLanguageInstruction("ml");

    expect(instruction).toContain(
      "Write all headings, caveats, and common property terms",
    );
    expect(instruction).toContain("Use the native script for Malayalam prose");
    expect(instruction).toContain(
      "Keep only proper names, canonical names of listed entities from the evidence",
    );
    expect(instruction).toContain(
      'ordinary English terms such as "concept area"',
    );
    expect(instruction).toContain(
      "do not append parenthetical English glosses",
    );
  });

  it("keeps the unavailable-language guard for future additions", () => {
    expect(
      languageUnavailableMessage({
        code: "ml",
        label: "Malayalam",
        nativeLabel: "മലയാളം",
        direction: "ltr",
        approvalState: "pending",
        reviewer: "AKHIL",
      }),
    ).toContain("not yet approved");
  });
});
