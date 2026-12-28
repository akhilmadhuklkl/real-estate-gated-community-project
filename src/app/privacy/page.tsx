import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy",
  description: "Privacy information for the private Meadowlyn Grove preview.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="planned-page">
      <div className="page-shell system-state__content">
        <p className="eyebrow">Privacy</p>
        <h1>Clear choices. Respectful handling.</h1>
        <p>
          The enquiry form in this private preview validates information only
          for the current request. It does not store, email, or forward the
          submitted details. No approved recipient, retention period, or
          production privacy notice has been configured yet.
        </p>
        <p>
          Do not submit sensitive financial, identity, health, or legal
          information. Production collection will remain disabled until the
          property owner approves the purpose, recipient, retention period,
          processors, and contact method for privacy requests.
        </p>
        <h2>Assistant and service diagnostics</h2>
        <p>
          When Google AI features are configured, assistant questions and the
          conversation context needed to answer are sent to Google&apos;s model
          service. Voice recordings are sent to Google for transcription when
          that feature is configured and used. The provider&apos;s data-handling
          terms apply to that processing. This demo does not save chat
          conversations or recordings in an application database.
        </p>
        <p>
          To check reliability, the app writes limited operational events to its
          server console. These include the request outcome, selected language,
          broad topic category, response time, citation count, approximate token
          counts, and categorical helpfulness feedback. The events do not
          contain the question, answer, recording, session ID, or contact
          details. Separate abuse-protection logs can include a random request
          ID and a short salted client hash. This demo has no persistent
          analytics dashboard or app-managed log retention. If deployed, the
          hosting provider&apos;s log-retention settings also apply.
        </p>
      </div>
    </main>
  );
}
