# Meadowlyn Grove

**A responsive property discovery experience for a fictional gated villa community.**

Meadowlyn Grove is a local portfolio product concept. It brings editorial storytelling, villa and community details, and a source-aware property concierge into one experience. The project demonstrates product design, frontend engineering, AI integration, and responsible handling of uncertain information.

## My role

I planned and built this solo portfolio project, including the responsive product experience, structured property content, assistant retrieval and safety boundaries, multilingual voice features, and evaluation materials.

## Portfolio preview

<details>
<summary>View the full-page desktop screenshot</summary>
<br />
<img src="docs/portfolio/screenshots/home-desktop.png" alt="Full-page desktop view of Meadowlyn Grove" width="720" />
</details>

<details>
<summary>View the full-page mobile screenshot</summary>
<br />
<img src="docs/portfolio/screenshots/home-mobile.png" alt="Full-page mobile view of Meadowlyn Grove" width="360" />
</details>

## Product highlights

- Responsive pages for community, villas, amenities, gallery, master plan, location, specifications, and contact
- Original concept artwork and structured fictional villa content
- A property concierge that can answer grounded questions, cite relevant information, and show related previews
- Multilingual assistant responses across English, Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada
- Microphone recording for server-side Google transcription, plus browser speech playback where supported
- Preview-only enquiry handling that does not store or deliver visitor details

## Engineering overview

| Area                   | Implementation                                                              |
| ---------------------- | --------------------------------------------------------------------------- |
| Web application        | Next.js 16, React 19, TypeScript 6, Tailwind CSS 4                          |
| Assistant              | Google Gemini through the AI SDK, enabled with a server-side API key        |
| Content and validation | Structured JSON content, Zod schemas, curated answer evidence               |
| Quality                | Vitest, Playwright, accessibility checks, and assistant evaluation fixtures |
| Voice                  | Google Gemini audio transcription and browser speech synthesis              |

The assistant separates answer generation from trusted visual preview selection. Responses use structured project evidence, include uncertainty when details are missing, and apply safety checks to unsupported or sensitive requests.

## Run locally

Requirements are Node.js 24 and Corepack. The repository pins pnpm 12.8.1 through its `packageManager` field.

```powershell
corepack pnpm install --frozen-lockfile
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
corepack pnpm dev
```

Open `http://localhost:3000`. The product pages and structured content work without a model key. To enable generated assistant answers and voice transcription, add your Google AI key to `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local`, then restart the dev server. Keep the key server-side and out of Git. Text prompts and recorded audio are sent to Google's AI service when those features are used. Live calls may use provider quota or incur charges depending on your account. Voice recording is optional, requires microphone permission, and is limited to 30 seconds. The app requests deletion of uploaded audio after transcription, though provider-side handling is subject to Google's service terms.

## Useful commands

```powershell
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

Optional browser suites are available with `corepack pnpm test:e2e`, `corepack pnpm test:responsive`, and `corepack pnpm test:performance` after installing Playwright Chromium.

## Portfolio materials

- [Product case study](docs/portfolio/CASE_STUDY.md)
- [Demo walkthrough](docs/portfolio/DEMO_GUIDE.md)
- [Assistant quality evaluation](docs/portfolio/ASSISTANT_QUALITY_EVALUATION.md)
- [Knowledge sources and governance](docs/portfolio/AI_KNOWLEDGE_SOURCES.md)
- [Live evaluation summary](docs/portfolio/AI_LIVE_EVALUATION.md)

## Project boundaries

All community, villa, amenity, distance, and availability details are fictional. The app has no active property listing, sales team, production contact route, or public deployment. Enquiry submissions receive a preview-only reference and are not stored or delivered to a person. Historical Glitz Pride materials are kept outside the repository when present.

This repository is a portfolio demonstration. Do not enter sensitive or real customer information, and do not treat generated answers as property, legal, financial, construction, or purchase advice. See the [case study](docs/portfolio/CASE_STUDY.md) and [demo guide](docs/portfolio/DEMO_GUIDE.md) for the product boundaries and walkthrough.
