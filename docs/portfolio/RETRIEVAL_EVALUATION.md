# Retrieval strategy experiment

Production retrieval remains lexical and now normalizes a small set of reviewed real-estate paraphrases. The optional live experiment compares that baseline with the existing semantic-plus-lexical ranker using Gemini embeddings. The experiment does not write an embedding index or switch production retrieval.

## Run the comparison

Set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`, then run:

```powershell
corepack pnpm test:retrieval-live
```

The run embeds the current portfolio knowledge records as retrieval documents, the original 24 retrieval fixtures as tuning queries, and 21 separate holdout fixtures as evaluation queries. The holdout includes English plus independently authored questions in Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada. Non-English cases are embedded in their original script. A reviewed English `retrievalQuery` is used only for lexical scoring and the hybrid ranker's lexical overlap signal. Hybrid candidates must first meet a fixed lexical evidence floor of 0.45, matching the production lexical threshold. Seven hybrid minimum-score thresholds are swept using only the original English tuning fixtures. The selected hybrid threshold is then applied once to the separate holdout set and compared with the fixed production lexical threshold. The report includes aggregate and per-language scores. Results are written to `outputs/retrieval-hybrid-evaluation-latest.json`. The `outputs` directory is ignored by Git because it may contain run-specific data.

## Current result

The original 24-case set passes 24/24 with the current offline lexical ranker. The 16-case regression set includes the English and Telugu visitor-parking paraphrases and the Kannada rainwater-harvesting question that exposed the previous misses. Reviewed parking synonyms and generic query-word filtering now recover those examples without lowering the retrieval threshold. The ranker passes all 16/16 regression cases. The independent holdout has 21 cases across the seven approved languages. At the fixed lexical threshold of 0.45 with top three results, it passes 21/21 and abstains on all 9/9 no-answer cases. The landscape-irrigation question is now correctly labeled as unsupported because the portfolio source only describes native planting, a rainwater-harvesting concept, and permeable surfaces. It does not specify an irrigation system. Offline lexical scoring uses reviewed English retrieval-query equivalents for non-English examples. It does not measure model translation quality.

The seven hybrid score thresholds are selected only on the original 24 cases. The lexical evidence floor is fixed to the production lexical threshold and is not selected from the holdout. In the initial live Gemini comparison, ungated hybrid returned evidence for two unsupported questions, asking how landscape irrigation is handled and which company manages visitor parking. The lexical evidence floor blocks candidates without a sufficient text match before semantic ranking, addressing both observed false positives. In a fresh live run on 28 December 2026, gated hybrid scored 21/21 on the corrected holdout and abstained on all 9/9 unsupported cases. Lexical also scored 21/21 and abstained on all 9/9 unsupported cases. Both approaches scored 9/9 for English and 2/2 for each of Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada. The gate fixes the observed hybrid abstention weakness, but hybrid does not outperform lexical on this fixture, so lexical retrieval remains the production default. The live report is generated locally and ignored by Git. These results are evaluation observations and do not establish broad language quality from a small fixture.

The earlier live comparisons that reported 24/24 lexical and hybrid results or 19/21 ungated hybrid results predate the final gated experiment. Treat them as historical. The gated result above supersedes them for the current retrieval records and fixtures.

The live run requires external Google API access. Ordinary tests skip the provider-dependent comparison when the API key is absent.
