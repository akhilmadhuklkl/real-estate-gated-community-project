# Thalivoryn Grove — AI Community Experience

A local portfolio application for a fictional gated villa community. The product demonstrates responsive property discovery, interactive villa and amenity content, a grounded multilingual AI concierge, visual answer previews, voice input, safety controls, and privacy-conscious enquiry flows.

## Portfolio mode

- Thalivoryn Grove, its homes, amenities, distances, contacts, and availability are fictional demo content.
- Original concept artwork in `public/media/thalivoryn-grove/` was created for this portfolio.
- Enquiry forms are demonstrations. They do not deliver or persist submissions.
- No sales, owner, WhatsApp, or production contact route is configured.
- The app is intended to run locally. This branch does not configure a public deployment.
- Historical Glitz Pride reference materials are kept separately in `archive/glitz-pride/` and are not served by the application.

## Run locally

Requirements: Node.js 24 and pnpm 12.

```powershell
pnpm install
Copy-Item .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`. The structured demo experience works without an AI key. To enable generative responses, set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`. Keep the key server-side and never commit `.env.local`. Browser speech recognition and speech output depend on browser support and permissions.

## Verify

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Optional browser suites are available with `pnpm test:e2e`, `pnpm test:responsive`, and `pnpm test:performance` after installing Playwright Chromium.

## Product tour

The home page introduces the concept. Use the navigation to explore villa details, amenities, a conceptual master plan, gallery, specifications, and fictional location content. Open the floating assistant to ask questions. Responses are grounded in the structured fictional project data and identify missing or uncertain information. Contextual answer panels can show related villa, gallery, location, contact, and portfolio case-study content. The case study at `/portfolio` explains architecture, design decisions, AI boundaries, and how to run the demo.

## Engineering overview

- Next.js App Router, React, and TypeScript
- Responsive component styling and accessible interaction patterns
- Structured fictional project content and curated assistant evidence
- Google Gemini through the AI SDK when a server-only key is configured
- Retrieval, source citations, answer policy checks, multilingual responses, and evaluation tests
- Local speech input and browser speech synthesis where supported
- Vitest, Playwright, and accessibility checks

See [`docs/portfolio/CASE_STUDY.md`](docs/portfolio/CASE_STUDY.md) for the portfolio narrative and [`content/data/thalivoryn-grove.json`](content/data/thalivoryn-grove.json) for fictional product data.
