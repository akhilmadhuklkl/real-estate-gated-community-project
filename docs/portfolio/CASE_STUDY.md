# Meadowlyn Grove — portfolio case study

## Summary

Meadowlyn Grove is a fictional gated-villa concept used to demonstrate an end-to-end property discovery product. The experience combines editorial storytelling and responsive browsing with an AI concierge that can answer grounded questions, show relevant visual content, and decline requests that require unavailable or current facts.

## Product challenge

Property information is commonly scattered across brochures, images, and sales conversations. Visitors need an approachable way to explore the offering and understand what is known, while a product team needs controls that prevent an assistant from inventing pricing, availability, legal status, or contact details.

## My role

I own this solo portfolio project and led its product planning, design direction, and technical decisions. I used AI-assisted coding during implementation, then reviewed and integrated the work across the responsive interface, structured content, assistant behavior, privacy controls, and evaluation. The result is a local portfolio application rather than a live property service.

## Experience

- Responsive home, community, villa, amenity, gallery, master-plan, location, specification, and contact screens
- Fictional, structured villa and community data with clear portfolio labeling
- Floating multilingual assistant with contextual visual previews
- Voice input and spoken output where browser support and user permission allow
- Recommendation, comparison, lead-qualification, and handoff demonstrations
- No live property, sales, or messaging destination

## Visual showcase

The full-page home captures show the responsive experience on desktop and mobile. They include the editorial hero, villa calls to action, residence gallery, community sections, and property guide entry point.

- [Open the full-page desktop screenshot](screenshots/home-desktop.png)
- [Open the full-page mobile screenshot](screenshots/home-mobile.png)

## AI and safety design

The assistant retrieves from a curated local knowledge package and can use a server-side Gemini model when configured. The application keeps user-facing response generation separate from trusted UI preview selection. Evidence identifiers gate preview types and source references. Policy checks cover unsupported claims, sensitive data, risky requests, and escalation needs. Evaluation fixtures include ordinary questions, missing-evidence cases, prompt-injection attempts, and other negative scenarios.

The demo is not a production property adviser. Its generated content and all property facts are fictional. Model output can be incorrect, and no generated answer should be treated as legal, financial, construction, or purchase advice.

## Quality evidence

The live evaluation has 11 curated cases across seven supported languages, covering direct answers, grounded villa facts, caveat preservation, unsupported claims, and safety boundaries. Its expanded judge now checks whether generated answers address the question as well as whether they are supported, properly caveated, and in the requested language. The previously recorded 8-of-8 answer result predates this directness check and should not be treated as a pass for the expanded rubric until the live suite is run again. This remains a small portfolio test set and does not establish production accuracy.

## Engineering highlights

- Next.js App Router, TypeScript, React, and reusable responsive components
- Zod-validated structured content and assistant preview contracts
- Retrieval and citation metadata with deterministic UI routing
- Multilingual handling for English, Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada
- Browser-native speech capabilities with graceful fallback
- Automated unit, integration, responsive, accessibility, and performance checks

## Privacy and operational boundaries

The enquiry form sends entered details to the app's own API for validation and returns a preview-only reference. The API does not store, email, forward, or deliver those details to a person. No phone number, WhatsApp destination, or real sales email is configured. Assistant prompts and recorded voice audio, when enabled, are sent to Google's AI service using a server-side key. After transcription, the app requests deletion of the uploaded audio. Provider-side handling remains subject to Google's service terms. Do not enter sensitive personal information into the demo. The app is configured for local use and non-indexing.

## Run the demo

Follow the local setup in the [repository README](../../README.md). The website pages and structured content remain usable without an AI key. Assistant answers and voice transcription need `GOOGLE_GENERATIVE_AI_API_KEY` in the local `.env.local` file. The [demo guide](DEMO_GUIDE.md) provides a short walkthrough and sample questions.

## Media and content provenance

The current application uses original Meadowlyn Grove concept artwork and fictional content created for the portfolio. Historical Glitz Pride materials may be preserved in a local, Git-ignored `archive/glitz-pride/` folder. They are excluded from this repository and the active application.

## Limitations and next steps

- No production property data, owner approval, real contacts, payments, CRM, or deployment is connected.
- Browser voice support varies by platform and may require permission.
- Generative answers depend on external Google AI service availability and model behavior.
- Before adapting this concept to a real community, replace fictional content with authorized material, conduct privacy and security review, validate every claim, and establish operational ownership.
