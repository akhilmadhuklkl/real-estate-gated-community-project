# Retrieval strategy experiment

The assistant continues to use lexical retrieval in production. The optional live experiment compares that baseline with the existing semantic-plus-lexical ranker using Gemini embeddings. It does not write an embedding index or change assistant runtime behavior.

## Run the comparison

Set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`, then run:

```powershell
corepack pnpm test:retrieval-live
```

The run embeds the current portfolio knowledge records as retrieval documents, the original 24 retrieval fixtures as tuning queries, and 13 separate holdout fixtures as evaluation queries. It sweeps seven hybrid minimum-score thresholds using only the original fixtures. It then applies the selected threshold once to the holdout set and compares that result with the fixed production lexical threshold. Results are written to `outputs/retrieval-hybrid-evaluation-latest.json`. The `outputs` directory is ignored by Git because it may contain run-specific data.

## Current result

On the original 18-record, 24-case tuning fixture, the lexical baseline passed 24/24 cases. Hybrid retrieval also reached 24/24 at a 0.75 minimum score. Other tested thresholds ranged from 3/24 to 23/24. The separate 13-case holdout is checked at the production lexical threshold of 0.45 with top three results. The current offline lexical baseline passes 10/13. It misses a natural airport-distance paraphrase, a water-reuse landscape question, and a question asking who to call to reserve a villa. These misses are recorded as the starting baseline, not silently counted as correct.

The seven hybrid thresholds are still selected only on the original 24 cases. Holdout results are not used to pick a threshold. A live hybrid holdout score has not yet been recorded. The current evidence supports keeping lexical retrieval as the default until the live comparison shows improvement on the holdout and is reviewed. The holdout is small and currently English-only. Further review should add independently authored multilingual paraphrases and more difficult no-answer cases. Any production switch should also consider latency and provider availability.

The live run requires external Google API access. Ordinary tests skip the provider-dependent comparison when the API key is absent.
