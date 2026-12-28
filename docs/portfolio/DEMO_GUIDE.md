# Portfolio demo guide

Use this short walkthrough when presenting Meadowlyn Grove to an interviewer, teammate, or reviewer. The project is a fictional portfolio concept. It is not connected to a real community, owner, sales team, or property listing.

## Before the demo

Run the app locally using the setup in the [repository README](../../README.md). The website pages and structured content work without a Google AI key. To demonstrate generated assistant answers or voice transcription, set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local` and restart the app. Voice recording needs microphone permission and browser support. The recording is sent to Google's AI service for transcription, and the app requests deletion of its uploaded audio afterward. Spoken playback uses the browser's speech synthesis feature. Provider calls can use quota or incur charges depending on the account.

Use only fictional example details. The enquiry form sends entries to the app's own API for validation, then returns a preview-only reference. It does not store or deliver those details. Do not enter real visitor information.

## Privacy-conscious diagnostics

While the local server is running, its terminal prints structured operational events for assistant outcomes, response time, language, broad topic, citations, token estimates, and categorical feedback. The app does not put question text, answer text, recordings, or contact details into these AI metric events. Security events can include a random request ID and a short salted client hash. The demo does not persist these events or provide a metrics dashboard. If the app is deployed, hosting-provider log retention settings apply. Treat terminal logs as operational data and do not publish them casually.

## Screenshot reference

The [full-page desktop capture](screenshots/home-desktop.png) and [full-page mobile capture](screenshots/home-mobile.png) show the home page in both layouts. They are tall page captures, so open each image separately to inspect the sections at full size.

## Five-minute walkthrough

1. **Introduce the concept.** Start on the home page and explain that Meadowlyn Grove is fictional. Point out the editorial design and responsive layout.
2. **Explore the community.** Visit `/villas`, open a villa detail, then show `/amenities` and `/master-plan`. Explain how the structured content supports consistent details across pages.
3. **Ask the assistant a supported question.** Try “What size and bedroom count is shown for the Courtyard Villa?” Show the answer, its source citation, and the related preview panel.
4. **Show an uncertainty boundary.** Ask “Is a swimming pool included?” The assistant should say the available portfolio content does not confirm it.
5. **Show a language and safety example.** Try the same villa question in one of the supported languages, then explain that the assistant also blocks private-data and prompt-injection requests and escalates high-stakes questions.
6. **Close on the build.** Visit `/contact` to show the enquiry flow and its preview-only handling, then open `/portfolio` for the project summary and limitations.

## Suggested discussion points

- The assistant grounds answers in a governed, structured source package and returns citations.
- A deterministic preview selector chooses related UI content from trusted evidence IDs.
- Unsupported facts produce an uncertainty response, while policy checks handle unsafe or high-stakes requests.
- Live model evaluation covers seven supported languages, answer caveats, citation metadata, and refusal or escalation cases.
- The project is local and portfolio-ready. It has no configured production deployment, real contacts, CRM, or persistent enquiry storage.

If the AI service is unavailable during a presentation, continue with the product pages and explain that generated answers and transcription depend on the external Google service. Avoid presenting an unavailable response as a product-quality result.
