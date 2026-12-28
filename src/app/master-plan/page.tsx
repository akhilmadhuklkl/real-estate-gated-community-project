import Image from "next/image";

import { MasterPlanViewer } from "@/components/master-plan/master-plan-viewer";
import { ActionLink } from "@/components/shared/action-link";
import { PageShell } from "@/components/shared/page-shell";
import { masterPlanPoints } from "@/lib/master-plan-content";
import { createPageMetadata } from "@/lib/seo";

import "./master-plan.css";

export const metadata = createPageMetadata({
  title: "Master plan",
  description:
    "Explore an accessible, portfolio-backed aerial reference for the Meadowlyn Grove villa community.",
  path: "/master-plan",
});

export default function MasterPlanPage() {
  return (
    <main className="master-plan-page">
      <section className="master-plan-hero" aria-labelledby="master-plan-title">
        <div className="master-plan-hero__image">
          <Image
            src="/media/meadowlyn-grove/hero.png"
            alt="Original concept artwork showing the fictional villa community"
            fill
            priority
            sizes="(max-width: 800px) 400vw, 120vw"
            quality={90}
          />
        </div>
        <div className="master-plan-hero__shade" />
        <PageShell className="master-plan-hero__copy">
          <p className="eyebrow">The community from above</p>
          <h1 id="master-plan-title">
            A place designed <em>to feel connected.</em>
          </h1>
          <p>
            Explore the fictional portfolio concept aerial through accessible
            reference points for residences, landscape, arrival and shared life.
          </p>
          <ActionLink href="#interactive-plan" inverse>
            Explore the plan
          </ActionLink>
        </PageShell>
      </section>

      <section className="master-plan-intro" aria-labelledby="plan-intro-title">
        <PageShell className="master-plan-intro__grid">
          <div>
            <p className="eyebrow">An illustrative overview</p>
            <h2 id="plan-intro-title">
              Understand the setting. <em>Keep the unknowns visible.</em>
            </h2>
          </div>
          <div>
            <p>
              The aerial is original portfolio artwork rather than a surveyed
              plan. Its reference points are illustrative and do not represent
              real plots, boundaries, ownership, availability or legal access.
            </p>
            <dl>
              <div>
                <dt>{masterPlanPoints.length}</dt>
                <dd>accessible reference points</dd>
              </div>
              <div>
                <dt>Unknown</dt>
                <dd>plot availability</dd>
              </div>
              <div>
                <dt>Pending</dt>
                <dd>plan approval</dd>
              </div>
            </dl>
          </div>
        </PageShell>
      </section>

      <section
        className="interactive-plan"
        id="interactive-plan"
        aria-labelledby="viewer-title"
      >
        <PageShell>
          <header className="interactive-plan__header">
            <div>
              <p className="eyebrow">Interactive reference</p>
              <h2 id="viewer-title">Choose a point to explore.</h2>
            </div>
            <p>
              Select a numbered point on the image or use the list below it.
              Both controls open the same information.
            </p>
          </header>
          <MasterPlanViewer />
        </PageShell>
      </section>

      <section
        className="plan-confirmation"
        aria-labelledby="confirmation-title"
      >
        <PageShell className="plan-confirmation__grid">
          <div>
            <p className="eyebrow">Before making a decision</p>
            <h2 id="confirmation-title">The concept has clear limits.</h2>
          </div>
          <div>
            <p>
              No sanctioned layout, plot schedule, construction status or real
              property information is represented in this portfolio concept.
            </p>
            <ActionLink href="/contact#schedule-visit">
              Read the portfolio case study
            </ActionLink>
          </div>
        </PageShell>
      </section>

      <section
        className="master-plan-next"
        aria-labelledby="master-plan-next-title"
      >
        <PageShell>
          <div>
            <p className="eyebrow">Continue exploring</p>
            <h2 id="master-plan-next-title">
              Step inside the villa reference.
            </h2>
          </div>
          <ActionLink href="/villas" inverse>
            Explore the villas
          </ActionLink>
        </PageShell>
      </section>
    </main>
  );
}
