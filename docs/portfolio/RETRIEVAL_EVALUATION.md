# Retrieval strategy experiment

Production retrieval remains lexical and now normalizes a small set of reviewed real-estate paraphrases. The optional live experiment compares that baseline with the existing semantic-plus-lexical ranker using Gemini embeddings. The experiment does not write an embedding index or switch production retrieval.

## Run the comparison

Set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`, then run:

```powershell
corepack pnpm test:retrieval-live
```

The run embeds the current portfolio knowledge records as retrieval documents, the original 24 retrieval fixtures as tuning queries, and 20 separate holdout fixtures as evaluation queries. The holdout includes English plus independently authored questions in Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada. Non-English cases are embedded in their original script. A reviewed English `retrievalQuery` is used only for lexical scoring and the hybrid ranker's lexical overlap signal. Seven hybrid minimum-score thresholds are swept using only the original English tuning fixtures. The selected threshold is then applied once to the separate holdout set and compared with the fixed production lexical threshold. The report includes aggregate and per-language scores. Results are written to `outputs/retrieval-hybrid-evaluation-latest.json`. The `outputs` directory is ignored by Git because it may contain run-specific data.

## Current result

The original 24-case set still passes 24/24 with the current offline lexical ranker. The 13 cases that exposed three paraphrase misses are now a regression set. Domain-term normalization fixed those cases, and the current ranker passes 13/13. The separate 20-case holdout checks generalization across the seven approved languages and harder questions with no supported answer. At the fixed lexical threshold of 0.45 with top three results, the baseline passes 16/20 overall and abstains for all 7/7 no-answer cases. Its four evidence misses are English visitor parking, English landscape irrigation, Telugu visitor parking, and Kannada rainwater harvesting. These results are preserved as the baseline and were not used to adjust the ranker. Offline lexical scoring uses reviewed English retrieval-query equivalents for non-English examples. It does not measure model translation quality.

The seven hybrid thresholds are selected only on the original 24 cases. The multilingual holdout results are not used to pick a threshold. In one live Gemini embedding run on 28 December 2026, the tuning-selected hybrid threshold was 0.75 and scored 24/24 on the original tuning cases. On the separate holdout, hybrid scored 18/20 and lexical scored 16/20. Hybrid per-language scores were English 8/8, Malayalam 2/2, Hindi 2/2, Arabic 2/2, Telugu 1/2, Tamil 2/2, and Kannada 1/2. Both approaches abstained on all 7 no-answer cases. Hybrid recovered the two English misses, while Telugu visitor parking and Kannada rainwater harvesting remained misses. This single small portfolio fixture makes hybrid a candidate for further validation, not a production switch. Keep lexical retrieval as the production default until results are replicated on a larger independently authored set and reviewed alongside latency and provider availability.

The earlier live comparison that reported 24/24 lexical and hybrid results predates domain-term normalization and this new holdout. Treat it as historical. Rerun the live comparison before drawing conclusions about hybrid retrieval.

The live run requires external Google API access. Ordinary tests skip the provider-dependent comparison when the API key is absent.
