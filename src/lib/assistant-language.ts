import { z } from "zod";

import approvedTranslations from "../../content/data/approved-translations.json";

export const assistantLanguageSchema = z.enum([
  "en",
  "ml",
  "hi",
  "ar",
  "te",
  "ta",
  "kn",
]);
export type AssistantLanguage = z.infer<typeof assistantLanguageSchema>;

export type AssistantLanguageOption = {
  code: AssistantLanguage;
  label: string;
  nativeLabel: string;
  direction: "ltr" | "rtl";
  approvalState: "approved" | "pending";
  reviewer: string;
};

export const assistantLanguageOptions: AssistantLanguageOption[] = [
  {
    code: "en",
    label: "English",
    nativeLabel: "English",
    direction: "ltr",
    approvalState: "approved",
    reviewer: "AKHIL",
  },
  {
    code: "ml",
    label: "Malayalam",
    nativeLabel: "മലയാളം",
    direction: "ltr",
    approvalState: "approved",
    reviewer: approvedTranslations.languages.ml.reviewer,
  },
  {
    code: "hi",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    direction: "ltr",
    approvalState: "approved",
    reviewer: approvedTranslations.languages.hi.reviewer,
  },
  {
    code: "ar",
    label: "Arabic",
    nativeLabel: "العربية",
    direction: "rtl",
    approvalState: "approved",
    reviewer: approvedTranslations.languages.ar.reviewer,
  },
  {
    code: "te",
    label: "Telugu",
    nativeLabel: "తెలుగు",
    direction: "ltr",
    approvalState: "approved",
    reviewer: approvedTranslations.languages.te.reviewer,
  },
  {
    code: "ta",
    label: "Tamil",
    nativeLabel: "தமிழ்",
    direction: "ltr",
    approvalState: "approved",
    reviewer: approvedTranslations.languages.ta.reviewer,
  },
  {
    code: "kn",
    label: "Kannada",
    nativeLabel: "ಕನ್ನಡ",
    direction: "ltr",
    approvalState: "approved",
    reviewer: approvedTranslations.languages.kn.reviewer,
  },
];

const optionByCode = new Map(
  assistantLanguageOptions.map((option) => [option.code, option]),
);

const scriptPatterns: Array<[AssistantLanguage, RegExp]> = [
  ["ml", /[\u0d00-\u0d7f]/u],
  ["hi", /[\u0900-\u097f]/u],
  ["ar", /[\u0600-\u06ff]/u],
  ["te", /[\u0c00-\u0c7f]/u],
  ["ta", /[\u0b80-\u0bff]/u],
  ["kn", /[\u0c80-\u0cff]/u],
];
const additionalScriptPatterns = [
  /[\u0980-\u09ff]/u,
  /[\u0a00-\u0a7f]/u,
  /[\u0a80-\u0aff]/u,
  /[\u0b00-\u0b7f]/u,
  /[\u0e00-\u0e7f]/u,
  /[\u0370-\u03ff]/u,
  /[\u0400-\u04ff]/u,
  /[\u0590-\u05ff]/u,
  /[\u4e00-\u9fff]/u,
];
const namedLanguagePatterns: Array<[AssistantLanguage, RegExp]> = [
  ["ml", /\b(?:malayalam|മലയാളം)\b/iu],
  ["hi", /\b(?:hindi|हिन्दी|हिंदी)\b/iu],
  ["ar", /\b(?:arabic|العربية)\b/iu],
  ["te", /\b(?:telugu|తెలుగు)\b/iu],
  ["ta", /\b(?:tamil|தமிழ்)\b/iu],
  ["kn", /\b(?:kannada|ಕನ್ನಡ)\b/iu],
  ["en", /\benglish\b/i],
];

export function detectAssistantLanguage(
  value: string,
): AssistantLanguage | null {
  for (const [language, pattern] of scriptPatterns) {
    if (pattern.test(value)) return language;
  }
  for (const [language, pattern] of namedLanguagePatterns) {
    if (pattern.test(value)) return language;
  }
  return null;
}

export function containsUnexpectedAssistantScript(
  value: string,
  targetLanguage: AssistantLanguage,
): boolean {
  const normalized = value
    .normalize("NFKC")
    .replace(/[\u200B-\u200D\uFEFF]/gu, "");

  return (
    scriptPatterns.some(
      ([language, pattern]) =>
        language !== targetLanguage && pattern.test(normalized),
    ) || additionalScriptPatterns.some((pattern) => pattern.test(normalized))
  );
}

export function shouldTranslateAssistantQuery(
  value: string,
  targetLanguage: AssistantLanguage,
): boolean {
  const detected = detectAssistantLanguage(value);
  return targetLanguage !== "en" && detected !== "en";
}

export function resolveAssistantLanguage(
  question: string,
  explicitLanguage: AssistantLanguage = "en",
): AssistantLanguageOption {
  const detected = detectAssistantLanguage(question);
  const requested =
    explicitLanguage !== "en" ? explicitLanguage : (detected ?? "en");
  return optionByCode.get(requested) ?? assistantLanguageOptions[0];
}

export function languageUnavailableMessage(
  option: AssistantLanguageOption,
): string {
  return `${option.label} project translations are not yet approved. I cannot translate project facts until a human-reviewed translation set and cross-language evaluation are approved. English remains the approved reference language.`;
}

export type AssistantMessageKey =
  keyof (typeof approvedTranslations.languages)["ml"]["messages"];

const englishMessages: Record<AssistantMessageKey, string> = {
  invalidQuestion:
    "Please ask a short, specific question about Meadowlyn Grove.",
  removePersonalData:
    "For privacy, please remove phone numbers, email addresses, or personal identifiers before asking your question.",
  insufficientEvidence:
    "That information is not confirmed in this portfolio material. This is a fictional concept with no real property listing or sales contact.",
  serviceUnavailable:
    "The property guide is temporarily unavailable. Please try again shortly.",
  unsupportedAnswer:
    "A supported answer could not be produced from the portfolio material. This concept has no real sales contact.",
  policyBoundary:
    "I cannot help with that request. I can help with approved public information about Meadowlyn Grove.",
  humanConfirmation:
    "That request requires review by an appropriately qualified professional. I can provide only supported portfolio information.",
};

export function assistantMessage(
  language: AssistantLanguage,
  key: AssistantMessageKey,
): string {
  if (language === "en") return englishMessages[key];
  return approvedTranslations.languages[language].messages[key];
}

export function targetLanguageInstruction(language: AssistantLanguage): string {
  const option = optionByCode.get(language) ?? assistantLanguageOptions[0];
  return language === "en"
    ? "Answer in English."
    : `Answer entirely in ${option.label} (${option.nativeLabel}). Use the native script for ${option.label} prose and do not mix in another language's script. Write all headings, caveats, and common property terms in ${option.label}. Keep only proper names, canonical names of listed entities from the evidence, citation tokens, and numeric values unchanged. Express measurement units in ${option.label} when a clear equivalent exists. Do not leave ordinary English terms such as "concept area", "bedrooms", "bathrooms", or "square feet" in the answer, and do not append parenthetical English glosses. Do not add unrelated metadata such as review dates or dataset IDs. Do not translate an unsupported claim into an apparently confirmed fact.`;
}

export function normalizeAssistantTypography(
  value: string,
  language: AssistantLanguage,
): string {
  if (language !== "ml") return value;
  return value.replace(/(\d)(?=[\u0d00-\u0d7f])/gu, "$1 ");
}
