import Image from "next/image";

import { ActionLink } from "@/components/shared/action-link";
import { PageShell } from "@/components/shared/page-shell";
import { amenities, amenityImages } from "@/lib/amenities-content";
import { createPageMetadata } from "@/lib/seo";

import "./amenities.css";

export const metadata = createPageMetadata({
  title: "Amenities",
  description:
    "Explore fictional shared-space concepts created for the Meadowlyn Grove portfolio application.",
  path: "/amenities",
  image: "/media/meadowlyn-grove/community.png",
});

export default function AmenitiesPage() {
  return (
    <main className="amenities-page">
      <section className="amenities-hero" aria-labelledby="amenities-title">
        <Image
          src="/media/meadowlyn-grove/community.png"
          alt="Original fictional community landscape concept artwork"
          fill
          priority
          sizes="(max-width: 800px) 400vw, 120vw"
          quality={90}
        />
        <div className="amenities-hero__shade" />
        <PageShell className="amenities-hero__copy">
          <p className="eyebrow">Beyond your front door</p>
          <h1 id="amenities-title">
            Room for the rituals <em>that make a community.</em>
          </h1>
          <p>
            Six shared amenities are named in the fictional portfolio concept.
            This experience shows those references while keeping their scope,
            location and delivery state transparent.
          </p>
          <ActionLink href="#amenity-list" inverse>
            Explore the shared spaces
          </ActionLink>
        </PageShell>
      </section>

      <section
        className="amenities-intro"
        aria-labelledby="amenity-story-title"
      >
        <PageShell className="amenities-intro__grid">
          <div>
            <p className="eyebrow">A fuller everyday</p>
            <h2 id="amenity-story-title">
              From quiet gardens to <em>shared energy.</em>
            </h2>
          </div>
          <div>
            <p>
              The fictional concept groups landscape, recreation, arrival, and
              safety themes to demonstrate community discovery.
            </p>
            <dl>
              <div>
                <dt>{amenities.length}</dt>
                <dd>fictional concept amenities</dd>
              </div>
              <div>
                <dt>6</dt>
                <dd>lifestyle purposes</dd>
              </div>
              <div>
                <dt>Pending</dt>
                <dd>delivery confirmation</dd>
              </div>
            </dl>
          </div>
        </PageShell>
      </section>

      <section
        className="amenity-list"
        id="amenity-list"
        aria-labelledby="amenity-list-title"
      >
        <PageShell>
          <header className="amenity-list__header">
            <div>
              <p className="eyebrow">The shared spaces</p>
              <h2 id="amenity-list-title">
                Designed around how life is lived.
              </h2>
            </div>
            <p>
              Each item is illustrative sample content and does not describe a
              real or delivered facility.
            </p>
          </header>
          <ol className="amenity-list__grid">
            {amenities.map((amenity) => (
              <li key={amenity.id}>
                <article className="amenity-card">
                  <div className="amenity-card__meta">
                    <span>{amenity.number}</span>
                    <span>{amenity.group}</span>
                  </div>
                  <h3>{amenity.name}</h3>
                  <p>{amenity.shortDescription}</p>
                  <div className="amenity-card__status">
                    <span aria-hidden="true" />
                    Delivery state: confirmation pending
                  </div>
                  <p className="amenity-card__note">
                    {amenity.publicationNote}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </PageShell>
      </section>

      <section
        className="amenity-visuals"
        aria-label="Original fictional amenity concept artwork"
      >
        <PageShell className="amenity-visuals__grid">
          {amenityImages.map((image, index) => (
            <figure
              key={`${image.src}-${index}`}
              data-wide={index === 0 || undefined}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 800px) 140vw, 100vw"
                    : "(max-width: 800px) 140vw, 50vw"
                }
                quality={90}
              />
              <figcaption>
                {image.label} · Original portfolio concept visual
              </figcaption>
            </figure>
          ))}
        </PageShell>
      </section>

      <section className="amenity-plan" aria-labelledby="amenity-plan-title">
        <PageShell className="amenity-plan__grid">
          <div>
            <p className="eyebrow">The community plan</p>
            <h2 id="amenity-plan-title">One setting. Many ways to belong.</h2>
          </div>
          <div>
            <p>
              Amenity positions in the artwork are illustrative. This concept is
              not a surveyed or approved master plan.
            </p>
            <ActionLink href="/contact#schedule-visit">
              Discuss the amenity plan
            </ActionLink>
          </div>
        </PageShell>
      </section>

      <section
        className="amenities-next"
        aria-labelledby="amenities-next-title"
      >
        <PageShell>
          <div>
            <p className="eyebrow">Continue exploring</p>
            <h2 id="amenities-next-title">Find the home at the heart of it.</h2>
          </div>
          <ActionLink href="/villas" inverse>
            Explore the villas
          </ActionLink>
        </PageShell>
      </section>
    </main>
  );
}
