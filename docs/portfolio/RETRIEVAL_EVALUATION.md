# Retrieval strategy experiment

Production retrieval remains lexical and now normalizes a small set of reviewed real-estate paraphrases. The optional live experiment compares that baseline with the existing semantic-plus-lexical ranker using Gemini embeddings. The experiment does not write an embedding index or switch production retrieval.

## Run the comparison

Set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`, then run:

```powershell
corepack pnpm test:retrieval-live
```

The run embeds the current portfolio knowledge records as retrieval documents, the original 24 retrieval fixtures as tuning queries, and 8 separate holdout fixtures as evaluation queries. It sweeps seven hybrid minimum-score thresholds using only the original fixtures. It then applies the selected threshold once to the holdout set and compares that result with the fixed production lexical threshold. Results are written to `outputs/retrieval-hybrid-evaluation-latest.json`. The `outputs` directory is ignored by Git because it may contain run-specific data.

## Current result

The original 24-case set still passes 24/24 with the current offline lexical ranker. The 13 cases that exposed three paraphrase misses are now a regression set. Domain-term normalization fixed those cases, and the current ranker passes 13/13. A new, separate 8-case holdout checks how well that change generalizes. The fixed lexical threshold of 0.45 with top three results passes 6/8. It misses a visitor-parking paraphrase and a landscape-irrigation question. Those two results are preserved as the new baseline and were not used to adjust the ranker.

The seven hybrid thresholds are selected only on the original 24 cases. The new holdout results are not used to pick a threshold. A live hybrid holdout score has not yet been recorded. The current evidence supports keeping lexical retrieval as the default until the live comparison shows improvement on the holdout and is reviewed. The holdout is small and currently English-only. Further review should add independently authored multilingual paraphrases and more difficult no-answer cases. Any production switch should also consider latency and provider availability.

The earlier live comparison that reported 24/24 lexical and hybrid results predates domain-term normalization and this new holdout. Treat it as historical. Rerun the live comparison before drawing conclusions about hybrid retrieval.

The live run requires external Google API access. Ordinary tests skip the provider-dependent comparison when the API key is absent.
