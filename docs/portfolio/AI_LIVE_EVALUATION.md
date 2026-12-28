# Live assistant answer evaluation

The live evaluation is an optional check of real Gemini-generated answers. It is separate from `pnpm test`, so routine checks remain offline and deterministic.

## Run it

Set `GOOGLE_GENERATIVE_AI_API_KEY` in the local, ignored `.env.local` file, then run:

```text
pnpm test:ai-live
```

The command sends a small curated set of questions through the assistant service. Answered cases are reviewed by a second model call for whether they directly answer the question, stay within the evidence, preserve required facts and caveats, and match the requested language. A clear unknown or unconfirmed response counts as a direct answer when the evidence lacks the requested fact. Citation existence and citation-to-source metadata are checked by deterministic code. The set also checks that unsupported questions abstain and that policy-boundary questions are refused or escalated.

Live provider calls can use account quota and may incur charges depending on the provider account. Do not run this command as part of every build or CI job.

## Report and interpretation

The latest report is written to `outputs/assistant-live-evaluation-latest.json`. The `outputs` folder is ignored by Git. It includes generated demo answers and evaluator notes, but never the API key.

A provider error is marked inconclusive because it does not show whether the answer would have passed. Review inconclusive cases and rerun when the provider is available. A failed answer criterion should be reviewed by a person before changing the assistant.

The model-based evaluator can make mistakes. Treat its assessment as a useful signal, not proof of correctness. Review failures and a sample of successful answers manually, especially before applying this workflow to real property data. The direct-answer criterion is a proxy for usefulness. It does not measure user satisfaction or replace human review.
