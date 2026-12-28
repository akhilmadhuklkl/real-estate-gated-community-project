import Image from "next/image";

import { EnquiryForm } from "@/components/contact/enquiry-form";
import { TrackedContactAction } from "@/components/contact/tracked-contact-action";
import { getContactActions } from "@/lib/contact-actions";
import { createPageMetadata } from "@/lib/seo";

import "./contact.css";

export const metadata = createPageMetadata({
  title: "Contact and visits",
  description:
    "Explore the enquiry and handoff experience in the fictional Meadowlyn Grove portfolio product.",
  path: "/contact",
  image: "/media/meadowlyn-grove/villa.png",
});

export default function ContactPage() {
  const actions = getContactActions();

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <Image
          className="contact-hero__image"
          src="/media/meadowlyn-grove/villa.png"
          alt="Original concept of a landscaped courtyard villa"
          fill
          priority
          sizes="(max-width: 800px) 400vw, 120vw"
          quality={90}
        />
        <div className="contact-hero__overlay" />
        <div className="page-shell contact-hero__content">
          <p className="eyebrow">Begin a conversation</p>
          <h1>See how enquiry journeys work.</h1>
          <p>
            Explore a privacy-conscious lead journey without submitting data to
            a real property owner or sales team.
          </p>
        </div>
      </section>

      <section className="contact-introduction">
        <div className="page-shell contact-introduction__grid">
          <div>
            <p className="eyebrow">A clear first step</p>
            <h2>One request. No assumptions.</h2>
          </div>
          <div className="contact-introduction__copy">
            <p>
              Every contact shown here is fictional. Phone and WhatsApp delivery
              are disabled so the interface can be demonstrated safely.
            </p>
            <p>
              The enquiry form validates your request and demonstrates every
              form state. It does not store, email, or forward personal details
              until an approved recipient and retention policy are configured.
            </p>
          </div>
        </div>
      </section>

      <section
        className="contact-actions"
        aria-labelledby="contact-actions-title"
      >
        <div className="page-shell">
          <div className="contact-actions__heading">
            <div>
              <p className="eyebrow">Choose your next step</p>
              <h2 id="contact-actions-title">Details when you need them.</h2>
            </div>
            <p>{actions.verificationNote}</p>
          </div>

          <div className="contact-actions__grid">
            <article className="contact-action-card contact-action-card--feature">
              <span className="contact-action-card__number">01</span>
              <div>
                <p className="contact-action-card__label">
                  Portfolio case study
                </p>
                <h3>Understand the product decisions.</h3>
                <p>
                  Review the product scope, privacy safeguards, testing
                  approach, and local setup.
                </p>
              </div>
              <TrackedContactAction
                action="brochure"
                href={actions.brochure.href}
                download={actions.brochure.downloadName}
                label="portfolio_case_study"
              >
                View case study <span aria-hidden="true">→</span>
              </TrackedContactAction>
            </article>

            <article className="contact-action-card">
              <span className="contact-action-card__number">02</span>
              <div>
                <p className="contact-action-card__label">Call</p>
                <h3>Calling is intentionally disabled.</h3>
                <p>{actions.office.address}</p>
              </div>
              <div className="contact-action-card__links">
                {actions.office.phones.map((phone, index) => (
                  <TrackedContactAction
                    key={phone.href}
                    action="call"
                    href={phone.href}
                    label={`kerala_mobile_${index + 1}`}
                  >
                    {phone.label} <span aria-hidden="true">↗</span>
                  </TrackedContactAction>
                ))}
              </div>
            </article>

            <article className="contact-action-card">
              <span className="contact-action-card__number">03</span>
              <div>
                <p className="contact-action-card__label">Email</p>
                <h3>Write with the details that matter.</h3>
                <p>
                  This non-deliverable example address demonstrates an email
                  handoff without contacting a real organisation.
                </p>
              </div>
              {actions.office.email ? (
                <TrackedContactAction
                  action="email"
                  href={actions.office.email.href}
                  label="kerala_office_email"
                >
                  {actions.office.email.label} <span aria-hidden="true">↗</span>
                </TrackedContactAction>
              ) : null}
            </article>

            <article className="contact-action-card">
              <span className="contact-action-card__number">04</span>
              <div>
                <p className="contact-action-card__label">WhatsApp</p>
                <h3>Continue in a familiar conversation.</h3>
                <p>
                  The component supports a consent-based WhatsApp handoff, but
                  no destination is configured in this local portfolio build.
                </p>
              </div>
              {actions.whatsapp.enabled && actions.whatsapp.href ? (
                <TrackedContactAction
                  action="whatsapp"
                  href={actions.whatsapp.href}
                  label="approved_whatsapp"
                  target="_blank"
                >
                  Open WhatsApp <span aria-hidden="true">↗</span>
                </TrackedContactAction>
              ) : (
                <span
                  className="contact-action-link contact-action-link--disabled"
                  aria-disabled="true"
                >
                  Disabled in portfolio mode
                </span>
              )}
            </article>
          </div>

          <p className="contact-actions__privacy">
            Action events record only the selected channel and page location.
            They do not include names, phone numbers, email addresses, or form
            entries.
          </p>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="page-shell">
          <EnquiryForm />
        </div>
      </section>

      <section className="contact-assurance">
        <div className="page-shell contact-assurance__grid">
          <div>
            <span>01</span>
            <h3>Minimal details</h3>
            <p>Only your name and one reply channel are required.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Explicit consent</h3>
            <p>The form stays inactive until you make an informed choice.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Honest delivery</h3>
            <p>
              Preview references never imply that an owner received the request.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
