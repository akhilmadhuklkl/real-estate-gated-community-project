# Retrieval strategy experiment

The assistant continues to use lexical retrieval in production. The optional live experiment compares that baseline with the existing semantic-plus-lexical ranker using Gemini embeddings. It does not write an embedding index or change assistant runtime behavior.

## Run the comparison

Set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`, then run:

```powershell
corepack pnpm test:retrieval-live
```

The run embeds the current portfolio knowledge records as retrieval documents and the 24 retrieval fixtures as retrieval queries. It sweeps seven hybrid minimum-score thresholds and writes a local report to `outputs/retrieval-hybrid-evaluation-latest.json`. The `outputs` directory is ignored by Git because it may contain run-specific data.

## Current result

On the current 18-record, 24-case fixture, the lexical baseline passed 24/24 cases. Hybrid retrieval also reached 24/24 at a 0.75 minimum score. Other tested thresholds ranged from 3/24 to 23/24. The best hybrid threshold was selected on this same small fixture, so the equal score is exploratory and does not demonstrate a general improvement. There is no independent holdout set yet.

The current result supports keeping lexical retrieval as the default. Semantic retrieval can be reconsidered after adding a larger, independently reviewed test set with more paraphrases, multilingual queries, and difficult no-answer questions. A future comparison should also measure latency and provider availability before any production switch.

The live run requires external Google API access. Ordinary tests skip the provider-dependent comparison when the API key is absent.
