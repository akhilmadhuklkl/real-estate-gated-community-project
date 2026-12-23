# Assistant knowledge sources

The assistant currently uses one fictional source, declared in `content/data/assistant-knowledge-sources.json`. The source manifest records its stable ID, type, portfolio-demo status, retrieval eligibility, review date, expiry, citation destination, and required qualification.

Knowledge chunks are built from `content/data/meadowlyn-grove.json`. Each chunk has a stable ID derived from its project-content item, a section locator, category-specific search terms, a SHA-256 content hash, and the source metadata from the manifest. The source has no human review date, so citations and prompts leave that date unset instead of implying a review occurred.

Only sources marked `approved` or `portfolio-demo`, explicitly marked retrieval-eligible, and not expired enter the retrieval set. The portfolio-demo status permits retrieval for the fictional demonstration while preserving the disclosure in its qualification and citation metadata.

When adding a future source, give it a unique source and document ID, identify its type, state, review date, expiry, citation destination, and qualification. Real property content should not be marked approved until its source and review are verified. Run the offline retrieval and answer evaluations after changing source content or search terms.
