# Meadowlyn Grove — AI Community Experience

A local portfolio application for a fictional gated villa community. The product demonstrates responsive property discovery, interactive villa and amenity content, a grounded multilingual AI concierge, visual answer previews, voice input, safety controls, and privacy-conscious enquiry flows.

## Portfolio mode

- Meadowlyn Grove, its homes, amenities, distances, contacts, and availability are fictional demo content.
- Original concept artwork in `public/media/meadowlyn-grove/` was created for this portfolio.
- Enquiry forms send details to the app's own API for validation and return a preview-only reference. The app does not store, email, forward, or deliver submissions to a person.
- No sales, owner, WhatsApp, or production contact route is configured.
- The app is intended to run locally. No public deployment is configured.
- Historical Glitz Pride reference materials are kept only in a local, Git-ignored archive when present. They are not included in this repository or served by the application.

## Run locally

Requirements: Node.js 24 and pnpm 12.

```powershell
pnpm install
Copy-Item .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`. The website pages and structured content work without an AI key. Assistant answers and voice transcription require `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`. Spoken playback uses the browser's speech synthesis support. Keep the key server-side and never commit `.env.local`.

## Verify

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Optional browser suites are available with `pnpm test:e2e`, `pnpm test:responsive`, and `pnpm test:performance` after installing Playwright Chromium.

## Product tour

The home page introduces the concept. Use the navigation to explore villa details, amenities, a conceptual master plan, gallery, specifications, and fictional location content. With the AI key configured, open the floating assistant to ask questions. Responses use the structured fictional project data and identify missing or uncertain information. Contextual answer panels can show related villa, gallery, location, contact, and portfolio case-study content. The case study at `/portfolio` explains the product, and the local demo walkthrough is in [`docs/portfolio/DEMO_GUIDE.md`](docs/portfolio/DEMO_GUIDE.md).

## Engineering overview

- Next.js App Router, React, and TypeScript
- Responsive component styling and accessible interaction patterns
- Structured fictional project content and curated assistant evidence
- Google Gemini through the AI SDK when a server-only key is configured
- Retrieval, source citations, answer policy checks, multilingual responses, and evaluation tests
- Local speech input and browser speech synthesis where supported
- Vitest, Playwright, and accessibility checks

See [`docs/portfolio/CASE_STUDY.md`](docs/portfolio/CASE_STUDY.md) for the portfolio narrative and [`content/data/meadowlyn-grove.json`](content/data/meadowlyn-grove.json) for fictional product data.
