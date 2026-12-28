import Image from "next/image";

import { LandmarkDirectory } from "@/components/location/landmark-directory";
import { ActionLink } from "@/components/shared/action-link";
import { PageShell } from "@/components/shared/page-shell";
import { locationContent, nearestLandmarks } from "@/lib/location-content";
import { createPageMetadata } from "@/lib/seo";

import "./location.css";

export const metadata = createPageMetadata({
  title: "Location",
  description:
    "Explore fictional location examples created for the Meadowlyn Grove portfolio application.",
  path: "/location",
  image: "/media/meadowlyn-grove/community.png",
});

export default function LocationPage() {
  return (
    <main className="location-page">
      <section className="location-hero" aria-labelledby="location-title">
        <Image
          src="/media/meadowlyn-grove/community.png"
          alt="Original fictional landscape concept artwork used to illustrate a location section"
          fill
          priority
          loading="eager"
          sizes="(max-width: 800px) 400vw, 120vw"
          quality={90}
        />
        <div className="location-hero__shade" />
        <PageShell className="location-hero__copy">
          <p className="eyebrow">Well connected</p>
          <h1 id="location-title">
            Everything within <em>easy reach.</em>
          </h1>
          <p>
            A fictional location scenario demonstrating how neighbourhood
            context can be presented without claiming a real address.
          </p>
          <ActionLink href="#location-overview" inverse>
            Explore the location
          </ActionLink>
        </PageShell>
      </section>

      <section
        className="location-overview"
        id="location-overview"
        aria-labelledby="location-overview-title"
      >
        <PageShell className="location-overview__grid">
          <div className="location-overview__map">
            <Image
              src="/media/meadowlyn-grove/community.png"
              alt="Fictional location section concept artwork"
              fill
              sizes="(max-width: 800px) 100vw, 56vw"
              quality={90}
            />
            <span>Portfolio concept artwork · not a location map</span>
          </div>
          <div className="location-overview__copy">
            <p className="eyebrow">Fictional location</p>
            <h2 id="location-overview-title">Location data is illustrative.</h2>
            <address>{locationContent.address}</address>
            <dl>
              <div>
                <dt>Data status</dt>
                <dd>Fictional portfolio example</dd>
              </div>
            </dl>
            <p className="location-overview__note">
              The example does not point to a real destination. There are no
              external directions or live journey-time links.
            </p>
          </div>
        </PageShell>
      </section>

      <section className="nearest" aria-labelledby="nearest-title">
        <PageShell>
          <header className="nearest__header">
            <div>
              <p className="eyebrow">Concept examples</p>
              <h2 id="nearest-title">Three places close to home.</h2>
            </div>
            <p>
              Names and distances below are fictional sample values. They do not
              describe a real neighbourhood.
            </p>
          </header>
          <div className="nearest__grid">
            {nearestLandmarks.map((landmark) => (
              <article key={landmark.name}>
                <p>{landmark.label}</p>
                <strong>
                  {landmark.distanceKm}
                  <small> km</small>
                </strong>
                <h3>{landmark.name}</h3>
                <span>Live travel time not published</span>
              </article>
            ))}
          </div>
        </PageShell>
      </section>

      <section className="landmarks" aria-labelledby="landmarks-title">
        <PageShell>
          <header className="landmarks__header">
            <div>
              <p className="eyebrow">Around the neighbourhood</p>
              <h2 id="landmarks-title">Explore sample distance data.</h2>
            </div>
            <p>
              These values exist only to demonstrate filtering and do not
              connect to a real place.
            </p>
          </header>
          <LandmarkDirectory />
        </PageShell>
      </section>

      <section
        className="location-confirmation"
        aria-labelledby="location-confirmation-title"
      >
        <PageShell className="location-confirmation__grid">
          <div>
            <p className="eyebrow">Plan the visit</p>
            <h2 id="location-confirmation-title">A clear demo boundary.</h2>
          </div>
          <div>
            <p>{locationContent.publicationNote}</p>
            <ActionLink href="/portfolio">
              Read the portfolio case study
            </ActionLink>
          </div>
        </PageShell>
      </section>

      <section className="location-next" aria-labelledby="location-next-title">
        <PageShell>
          <div>
            <p className="eyebrow">Continue exploring</p>
            <h2 id="location-next-title">See the community in context.</h2>
          </div>
          <ActionLink href="/master-plan" inverse>
            Explore the master plan
          </ActionLink>
        </PageShell>
      </section>
    </main>
  );
}
