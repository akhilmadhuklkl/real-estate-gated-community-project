# Assistant quality evaluation

The live assistant suite exercises directness, answer grounding, caveat preservation, response language, citation integrity, unsupported-question handling, and policy boundaries. A directness check means the answer must address the actual question. A clear "unknown" or "unconfirmed" response counts when the evidence does not establish the requested fact. A related fact or generic caveat by itself does not count. Fixtures cover English, Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada, plus price uncertainty, unsupported amenities, legal escalation, and prompt-injection refusal.

## Run the live evaluation

With `GOOGLE_GENERATIVE_AI_API_KEY` set in `.env.local`, run:

```powershell
corepack pnpm test:ai-live
```

The test spaces provider requests to reduce quota-related failures. It writes answers and judge results to `outputs/assistant-live-evaluation-latest.json`, which is ignored by Git. For each generated answer, the report includes the judge result for directness, required facts, caveats, unsupported claims, and requested language. Citation existence and source metadata are checked separately by deterministic code. A live test is considered incomplete if no generated answer reaches the answer-quality judge. Individual provider failures are reported as inconclusive and must not be counted as quality passes.

The local, provider-independent service and policy tests remain available through `corepack pnpm test`. They verify request validation, evidence abstention, deterministic citation metadata, privacy checks, prompt-injection handling, high-stakes escalation, and provider-failure behavior.

Live evaluation uses an external model and may be affected by rate limits or provider availability. The model judge can also make mistakes. Review failures and a sample of passes by hand. A passing run is a useful regression signal, not a guarantee that every real-world language variation is handled correctly.
