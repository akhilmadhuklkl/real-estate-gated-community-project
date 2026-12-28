# Portfolio demo rehearsal

## Rehearsal result

The local portfolio walkthrough was rehearsed on the development app. All 13 public routes loaded with their expected page title and main heading. The responsive suite passed all 40 checks across desktop at 1280 × 800 and iPhone-sized 390 × 844 viewports. No browser console errors or warnings were observed during the walkthrough.

## Walkthrough flow

1. **Open the landing page.** Introduce Meadowlyn Grove as a fictional portfolio concept. Use the hero links to visit the villas or the contact demonstration.
2. **Show the product pages.** Visit the community, villas, villa detail, amenities, master plan, gallery, location, and specifications pages. The accessibility and privacy pages are useful supporting destinations.
3. **Demonstrate a grounded assistant answer.** Ask “What size and bedroom count is shown for the Courtyard Villa?” The response gives the fictional 2,800 sq ft, two-level, four-bedroom details, includes a citation, and opens a matching villa preview.
4. **Show an uncertainty boundary.** Ask “Is a swimming pool included?” The assistant says that the portfolio material does not confirm it.
5. **Show multilingual support.** Ask the villa question in Malayalam. The rehearsal returned a Malayalam answer with a supporting citation and villa preview. English, Malayalam, Hindi, Arabic, Telugu, Tamil, and Kannada are available in the language selector.
6. **Explain the enquiry flow.** The contact form validates fictional details and returns a preview reference. It does not store or forward the submitted details. Phone and WhatsApp delivery are disabled in portfolio mode.
7. **Close on the case study.** Open `/portfolio` to summarize the product decisions, engineering approach, and limitations.

## Presentation notes

- The page content, villa information, distances, and amenities are fictional and should be described as concept data.
- Generated assistant answers require a server-side Google AI key. Prompts and voice recordings are sent to Google's AI service. Provider availability, quota, and possible charges depend on the configured account.
- Voice input was not exercised during this rehearsal because it requires microphone permission. Spoken playback depends on browser support.
- The development server displays a Next.js development indicator over the page. For a polished screen-share, use the production build and start command from the README.
- No deployment, real listing, sales recipient, persistent enquiry storage, CRM, or payment flow is configured.

## Verification scope

This rehearsal covered route availability, page headings, responsive viewport bounds, the assistant's supported and unsupported example questions, one Malayalam response, and the preview-only enquiry response. It did not verify real-world property facts, production service availability, provider-side retention, or voice transcription with a live microphone.
