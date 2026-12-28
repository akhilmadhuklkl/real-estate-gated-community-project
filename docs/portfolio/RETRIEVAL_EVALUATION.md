# Retrieval strategy experiment

Production retrieval remains lexical and now normalizes a small set of reviewed real-estate paraphrases. The optional live experiment compares that baseline with the existing semantic-plus-lexical ranker using Gemini embeddings. The experiment does not write an embedding index or switch production retrieval.

## Run the comparison

Set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`, then run:

```powershell
corepack pnpm test:retrieval-live
```

The run embeds the current portfolio knowledge records as retrieval documents, the original 24 retrieval fixtures as tuning queries, and 20 separate holdout fixtures as evaluation queries. The holdout includes English plus independently authored questions in Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada. Non-English cases are embedded in their original script. A reviewed English `retrievalQuery` is used only for lexical scoring and the hybrid ranker's lexical overlap signal. Seven hybrid minimum-score thresholds are swept using only the original English tuning fixtures. The selected threshold is then applied once to the separate holdout set and compared with the fixed production lexical threshold. The report includes aggregate and per-language scores. Results are written to `outputs/retrieval-hybrid-evaluation-latest.json`. The `outputs` directory is ignored by Git because it may contain run-specific data.

## Current result

The original 24-case set passes 24/24 with the current offline lexical ranker. The 16-case regression set includes the English and Telugu visitor-parking paraphrases and the Kannada rainwater-harvesting question that exposed the previous misses. Reviewed parking synonyms and generic query-word filtering now recover those examples without lowering the retrieval threshold. The ranker passes all 16/16 regression cases. The independent holdout has 21 cases across the seven approved languages. At the fixed lexical threshold of 0.45 with top three results, it passes 21/21 and abstains on all 9/9 no-answer cases. The landscape-irrigation question is now correctly labeled as unsupported because the portfolio source only describes native planting, a rainwater-harvesting concept, and permeable surfaces. It does not specify an irrigation system. Offline lexical scoring uses reviewed English retrieval-query equivalents for non-English examples. It does not measure model translation quality.

The seven hybrid thresholds are selected only on the original 24 cases. The multilingual holdout results are not used to pick a threshold. A prior live Gemini embedding run used the earlier holdout labels, where landscape irrigation was treated as supported. It scored 20/21 and retrieved visitor-parking evidence for the unsupported question about which company manages visitor parking. That run is not comparable to the corrected holdout and should be rerun before making any hybrid-versus-lexical claim. Keep lexical retrieval as the production default. The corrected offline holdout is fully green, while a fresh live semantic comparison remains future validation work.

The earlier live comparison that reported 24/24 lexical and hybrid results predates domain-term normalization and this holdout. Treat it as historical. Rerun the live comparison before drawing conclusions about hybrid retrieval.

The live run requires external Google API access. Ordinary tests skip the provider-dependent comparison when the API key is absent.
