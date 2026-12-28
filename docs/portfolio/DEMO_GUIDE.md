# Portfolio demo guide

Use this short walkthrough when presenting Meadowlyn Grove to an interviewer, teammate, or reviewer. The project is a fictional portfolio concept. It is not connected to a real community, owner, sales team, or property listing.

## Before the demo

Run the app locally using the setup in the [repository README](../../README.md). The website pages and structured content work without a Google AI key. To demonstrate generated assistant answers or voice transcription, set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local` and restart the app. Voice recording needs microphone permission and browser support. The recording is sent to Google's AI service for transcription, and the app requests deletion of its uploaded audio afterward. Spoken playback uses the browser's speech synthesis feature. Provider calls can use quota or incur charges depending on the account.

Use only fictional example details. The enquiry form sends entries to the app's own API for validation, then returns a preview-only reference. It does not store or deliver those details. Do not enter real visitor information.

## Privacy-conscious diagnostics

While the local server is running, its terminal prints structured operational events for assistant outcomes, response time, language, broad topic, citations, token estimates, and categorical feedback. The app does not put question text, answer text, recordings, or contact details into these AI metric events. Security events can include a random request ID and a short salted client hash. The demo does not persist these events or provide a metrics dashboard. If the app is deployed, hosting-provider log retention settings apply. Treat terminal logs as operational data and do not publish them casually.

## Screenshot reference

The [full-page desktop capture](screenshots/home-desktop.png) and [full-page mobile capture](screenshots/home-mobile.png) show the home page in both layouts. They are tall page captures, so open each image separately to inspect the sections at full size.

## Five-minute presenter script

Use this as a speaking guide. Keep the fictional-project and preview-only boundaries clear throughout the demo.

### 0:00–0:30 | Introduce the concept

**Say:** “This is Meadowlyn Grove, a fictional gated-villa community created for my portfolio. I built it to show how property discovery, practical information, and a helpful assistant can fit into one responsive experience.”

**Show:** The home page on desktop. If convenient, briefly show the mobile layout or the saved mobile screenshot.

### 0:30–1:20 | Walk through the visitor experience

**Say:** “The main journey starts with the community, then helps visitors explore home options, shared spaces, and the site plan.”

**Show:** `/community`, `/villas`, one villa detail, `/amenities`, and `/master-plan`. Point out that the details are illustrative portfolio content.

### 1:20–2:25 | Demonstrate an evidence-based answer

**Ask:** “What concept size and bedroom count is shown for the Courtyard Villa?”

**Say:** “The assistant answers from the project content, shows its source citation, and opens a related preview. This example describes a fictional concept villa as 2,800 square feet with four bedrooms, not a real listing or offer.”

**Show:** The answer, citation, and matching preview. Assistant responses require the configured Google AI service.

### 2:25–3:05 | Demonstrate an uncertainty boundary

**Ask:** “Is a swimming pool included?”

**Say:** “The project content does not confirm that feature, so the assistant should say it is unconfirmed rather than guess.”

### 3:05–3:45 | Show language and safety behavior

**Show:** One supported language option if the live service is available. English, Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada are supported by the application.

**Say:** “The language can change while the answer remains tied to the same project evidence. Requests for unsupported facts, private information, or high-stakes advice have separate guardrails.”

### 3:45–4:25 | Explain enquiry handling

**Show:** `/contact` and use fictional sample details only.

**Say:** “The form validates a sample entry and returns a preview reference. This portfolio build does not save the enquiry or deliver it to a sales team.”

### 4:25–5:00 | Close with the engineering summary

**Show:** `/portfolio`.

**Say:** “The project brings together responsive pages, structured content, cited assistant answers, multilingual support, and guardrails for uncertain requests. A real product would need verified property information and approved operational integrations.”

## Demo fallback plan

- **If the Google AI service is unavailable:** Continue with the website pages and describe the assistant flow without presenting a failed response as a successful answer. Provider availability, quota, and possible charges depend on the configured account.
- **If a translated answer is not available or looks incorrect:** Use the English example and describe the supported-language options without claiming that the live translation passed.
- **If voice input comes up:** Skip the live microphone demo unless permission and provider access are ready. Voice input sends audio to Google's service for transcription, and the app requests deletion of the uploaded audio afterward.
- **If the demo is recorded or shared:** Use fictional sample details only. Do not enter real visitor information.

## Suggested discussion points

- The assistant grounds answers in a governed, structured source package and returns citations.
- A deterministic preview selector chooses related UI content from trusted evidence IDs.
- Unsupported facts produce an uncertainty response, while policy checks handle unsafe or high-stakes requests.
- Live model evaluation covers seven supported languages, answer caveats, citation metadata, and refusal or escalation cases.
- The project is local and portfolio-ready. It has no configured production deployment, real contacts, CRM, or persistent enquiry storage.

If the AI service is unavailable during a presentation, continue with the product pages and explain that generated answers and transcription depend on the external Google service. Avoid presenting an unavailable response as a product-quality result.
