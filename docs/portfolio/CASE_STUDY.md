# Thalivoryn Grove — portfolio case study

## Summary

Thalivoryn Grove is a fictional gated-villa concept used to demonstrate an end-to-end property discovery product. The experience combines editorial storytelling and responsive browsing with an AI concierge that can answer grounded questions, show relevant visual content, and decline requests that require unavailable or current facts.

## Product challenge

Property information is commonly scattered across brochures, images, and sales conversations. Visitors need an approachable way to explore the offering and understand what is known, while a product team needs controls that prevent an assistant from inventing pricing, availability, legal status, or contact details.

## Experience

- Responsive home, community, villa, amenity, gallery, master-plan, location, specification, and contact screens
- Fictional, structured villa and community data with clear portfolio labeling
- Floating multilingual assistant with contextual visual previews
- Voice input and spoken output where browser support and user permission allow
- Recommendation, comparison, lead-qualification, and handoff demonstrations
- No live property, sales, or messaging destination

## AI and safety design

The assistant retrieves from a curated local knowledge package and can use a server-side Gemini model when configured. The application keeps user-facing response generation separate from trusted UI preview selection. Evidence identifiers gate preview types and source references. Policy checks cover unsupported claims, sensitive data, risky requests, and escalation needs. Evaluation fixtures include ordinary questions, missing-evidence cases, prompt-injection attempts, and other negative scenarios.

The demo is not a production property adviser. Its generated content and all property facts are fictional. Model output can be incorrect, and no generated answer should be treated as legal, financial, construction, or purchase advice.

## Engineering highlights

- Next.js App Router, TypeScript, React, and reusable responsive components
- Zod-validated structured content and assistant preview contracts
- Retrieval and citation metadata with deterministic UI routing
- Multilingual handling for English, Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada
- Browser-native speech capabilities with graceful fallback
- Automated unit, integration, responsive, accessibility, and performance checks

## Privacy and operational boundaries

The enquiry flow is a UI demonstration and does not send or persist submissions. No phone number, WhatsApp destination, or real sales email is configured. AI requests, when enabled, are sent to Google using a server-side key. Do not enter sensitive personal information into the demo. The app is configured for local use and non-indexing.

## Run the demo

Follow the local setup in the [repository README](../../README.md). The structured demo remains usable without an AI key. For generative responses, create a local `.env.local` from `.env.example` and set `GOOGLE_GENERATIVE_AI_API_KEY` without committing it.

## Media and content provenance

The current application uses original Thalivoryn Grove concept artwork and fictional content created for the portfolio. Historical Glitz Pride materials are preserved in the local `archive/glitz-pride/` folder for possible future reference and are not part of the active application or this case study.

## Limitations and next steps

- No production property data, owner approval, real contacts, payments, CRM, or deployment is connected.
- Browser voice support varies by platform and may require permission.
- Generative answers depend on external Google AI service availability and model behavior.
- Before adapting this concept to a real community, replace fictional content with authorized material, conduct privacy and security review, validate every claim, and establish operational ownership.
