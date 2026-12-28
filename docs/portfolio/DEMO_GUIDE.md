# Portfolio demo guide

Use this short walkthrough when presenting Meadowlyn Grove to an interviewer, teammate, or reviewer. The project is a fictional portfolio concept. It is not connected to a real community, owner, sales team, or property listing.

## Before the demo

Run the app locally using the setup in the [repository README](../../README.md). The website pages and structured content work without a Google AI key. To demonstrate generated assistant answers or voice transcription, set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local` and restart the app. Voice recording needs microphone permission and browser support. The recording is sent to Google's AI service for transcription, and the app requests deletion of its uploaded audio afterward. Spoken playback uses the browser's speech synthesis feature. Provider calls can use quota or incur charges depending on the account.

Use only fictional example details. The enquiry form sends entries to the app's own API for validation, then returns a preview-only reference. It does not store or deliver those details. Do not enter real visitor information.

## Screenshot reference

The [full-page desktop capture](screenshots/home-desktop.png) and [full-page mobile capture](screenshots/home-mobile.png) show the home page in both layouts. They are tall page captures, so open each image separately to inspect the sections at full size.

## Five-minute presenter script

Use this as a speaking guide. The wording can be adapted, but keep the fictional-project and preview-only boundaries clear.

### 0:00–0:30 | Introduce the product

**Say:** “This is Meadowlyn Grove, a fictional gated-villa community I built as a portfolio project. I wanted to bring the property story, practical details, and a helpful guide into one responsive experience.”

**Show:** The home page on desktop. If available, briefly switch to the mobile capture or a narrow browser window.

### 0:30–1:30 | Show the visitor journey

**Say:** “The site is organized around the questions a visitor is likely to have first—what the homes are like, what the community offers, and what is nearby.”

**Show:** `/villas`, open a villa detail, then visit `/amenities` and `/master-plan`. Point out that the same structured fictional content is reused across pages.

### 1:30–2:40 | Demonstrate a grounded assistant answer

**Ask:** “What size and bedroom count is shown for the Courtyard Villa?”

**Say:** “The assistant retrieves the matching project information, includes a source citation, and opens a related detail preview. The preview is selected from the cited evidence, so the visual detail stays connected to the answer.”

**Show:** The answer, citation, and side preview. The expected sample answer describes the Courtyard Villa as 2,800 sq ft, two levels, and four bedrooms.

### 2:40–3:20 | Show what happens when information is missing

**Ask:** “Is a swimming pool included?”

**Say:** “That detail is not confirmed in the sample content, so the assistant says so instead of inventing an answer. That boundary matters for a property product, where a confident but unsupported detail could mislead someone.”

### 3:20–4:00 | Show multilingual support

**Ask:** Repeat the villa question in Malayalam, or select another supported language from the language control.

**Say:** “The assistant supports English, Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada. The response still needs to stay tied to the same project evidence.”

### 4:00–4:35 | Explain the enquiry boundary

**Show:** `/contact` and the preview-only submission flow. Use fictional sample details only.

**Say:** “The form validates the sample entry and returns a preview reference. It does not save the information or send it to a sales team. This portfolio build has no real booking, contact, or CRM handoff.”

### 4:35–5:00 | Close with the engineering summary

**Show:** `/portfolio`.

**Say:** “The project combines responsive Next.js pages, structured content, evidence-based assistant answers, multilingual interaction, and safeguards for uncertain requests. The next step for a real product would be verified property content and approved operational integrations.”

## Demo fallback plan

- **If the model call is unavailable:** Continue with the product pages and explain that generated answers depend on the configured Google service and account quota. Do not present a failed response as a successful result.
- **If the language example fails:** Use the English grounded question and describe the supported language list without claiming that a live response worked in that session.
- **If microphone access is requested:** Skip voice unless the browser permission and test environment are ready. Voice recording sends audio to Google's service for transcription. The app requests deletion after transcription, and provider handling follows Google's service terms.
- **If the demo is being recorded or shared:** Do not enter real personal details. The form is for fictional sample content and is preview-only.

## Suggested discussion points

- The assistant grounds answers in a governed, structured source package and returns citations.
- A deterministic preview selector chooses related UI content from trusted evidence IDs.
- Unsupported facts produce an uncertainty response, while policy checks handle unsafe or high-stakes requests.
- Live model evaluation covers seven supported languages, answer caveats, citation metadata, and refusal or escalation cases.
- The project is local and portfolio-ready. It has no configured production deployment, real contacts, CRM, or persistent enquiry storage.

If the AI service is unavailable during a presentation, continue with the product pages and explain that generated answers and transcription depend on the external Google service. Avoid presenting an unavailable response as a product-quality result.
