# Retrieval strategy experiment

Production retrieval remains lexical and now normalizes a small set of reviewed real-estate paraphrases. The optional live experiment compares that baseline with the existing semantic-plus-lexical ranker using Gemini embeddings. The experiment does not write an embedding index or switch production retrieval.

## Run the comparison

Set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`, then run:

```powershell
corepack pnpm test:retrieval-live
```

The run embeds the current portfolio knowledge records as retrieval documents, the original 24 retrieval fixtures as tuning queries, and 21 separate holdout fixtures as evaluation queries. The holdout includes English plus independently authored questions in Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada. Non-English cases are embedded in their original script. A reviewed English `retrievalQuery` is used only for lexical scoring and the hybrid ranker's lexical overlap signal. Seven hybrid minimum-score thresholds are swept using only the original English tuning fixtures. The selected threshold is then applied once to the separate holdout set and compared with the fixed production lexical threshold. The report includes aggregate and per-language scores. Results are written to `outputs/retrieval-hybrid-evaluation-latest.json`. The `outputs` directory is ignored by Git because it may contain run-specific data.

## Current result

The original 24-case set passes 24/24 with the current offline lexical ranker. The 16-case regression set includes the English and Telugu visitor-parking paraphrases and the Kannada rainwater-harvesting question that exposed the previous misses. Reviewed parking synonyms and generic query-word filtering now recover those examples without lowering the retrieval threshold. The ranker passes all 16/16 regression cases. The independent holdout has 21 cases across the seven approved languages. At the fixed lexical threshold of 0.45 with top three results, it passes 21/21 and abstains on all 9/9 no-answer cases. The landscape-irrigation question is now correctly labeled as unsupported because the portfolio source only describes native planting, a rainwater-harvesting concept, and permeable surfaces. It does not specify an irrigation system. Offline lexical scoring uses reviewed English retrieval-query equivalents for non-English examples. It does not measure model translation quality.

The seven hybrid thresholds are selected only on the original 24 cases. The multilingual holdout results are not used to pick a threshold. In a fresh live Gemini embedding run on 28 December 2026, the selected hybrid threshold was 0.75 and scored 19/21 on the corrected holdout. It returned evidence for two unsupported questions, asking how landscape irrigation is handled and which company manages visitor parking. Lexical scored 21/21 and abstained for all 9/9 unsupported questions. Hybrid scored 7/9 on English and 2/2 for each of Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada. The live comparison confirms that semantic ranking is less reliable on this small set, so lexical retrieval remains the production default. The live report is generated locally and ignored by Git. This result is an evaluation observation, not a claim that a small fixture proves broad language quality.

The earlier live comparison that reported 24/24 lexical and hybrid results predates domain-term normalization and this holdout. Treat it as historical. The fresh run above supersedes it for the current retrieval records and fixtures.

The live run requires external Google API access. Ordinary tests skip the provider-dependent comparison when the API key is absent.
