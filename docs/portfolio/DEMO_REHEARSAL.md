# Portfolio demo rehearsal

## Latest verification

The production build was checked in Chrome at desktop and mobile sizes. All 13 public pages returned HTTP 200, showed a page heading, stayed within the viewport width, and loaded their inline images.

| Check                    | Result                                                                    |
| ------------------------ | ------------------------------------------------------------------------- |
| Route and heading sweep  | 13 routes at 1440 × 900 and 390 × 844                                     |
| Horizontal overflow      | None found in either viewport                                             |
| Inline image loading     | No failed images after eager loading                                      |
| Portfolio screenshots    | Refreshed from the final production build at desktop and mobile sizes     |
| Responsive browser suite | 40 checks across 1280 × 800 and 390 × 844                                 |
| End-to-end browser suite | 70 checks passed across desktop and mobile, including WCAG axe audits     |
| Offline quality checks   | Formatting, lint, TypeScript, 197 unit tests, and production build passed |

The browser suites use desktop and mobile profiles. They cover page bounds, typography, header behavior, the property guide, visual previews, contact preview layout, lead qualification, enquiry flows, and route journeys. Automated accessibility checks found no WCAG A or AA violations in the tested pages and dialogs. Live model answers and voice transcription are provider-dependent and were not part of this offline verification pass.

## Walkthrough flow

1. **Introduce the concept.** Start on the home page and explain that Meadowlyn Grove is a fictional portfolio concept. Point out the responsive editorial design.
2. **Explore the community.** Visit `/community`, `/villas`, a villa detail, `/amenities`, and `/master-plan`. Explain how structured content keeps the fictional details consistent.
3. **Ask a grounded assistant question.** Try “What size and bedroom count is shown for the Courtyard Villa?” Show the answer, citation, and related villa preview. Generated answers need a configured Google AI key.
4. **Show an uncertainty boundary.** Ask “Is a swimming pool included?” The assistant should explain that the portfolio material does not confirm it.
5. **Show language and safety behavior.** Ask the villa question in a supported language. Explain that private-data and prompt-injection requests are blocked and high-stakes questions are escalated.
6. **Explain the enquiry flow.** Visit `/contact`. The form validates demo details and returns a preview reference. It does not store or deliver details to a person.
7. **Close on the case study.** Open `/portfolio` to summarize product decisions, engineering, and limitations.

## Presentation notes

- Community, villa, amenity, distance, and availability details are fictional concept data.
- Prompts and optional voice recordings are sent to Google's AI service when those features are used. Provider availability, quota, and possible charges depend on the account.
- Voice recording requires microphone permission and browser support. Spoken playback depends on browser speech synthesis support.
- There is no real listing, sales recipient, CRM, persistent enquiry storage, or public production deployment.
- The full-page captures are available as [desktop](screenshots/home-desktop.png) and [mobile](screenshots/home-mobile.png) images.

## Verification limits

This pass checked page availability, headings, viewport bounds, inline image loading, responsive interactions, and automated accessibility rules. It does not validate real-world property facts, prove production accuracy, or establish provider-side data handling. Two unit tests are intentionally skipped in the current suite. Automated assistant fixtures and the optional live model evaluation are documented separately in [assistant quality evaluation](ASSISTANT_QUALITY_EVALUATION.md) and [live evaluation](AI_LIVE_EVALUATION.md).
