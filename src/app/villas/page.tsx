import Image from "next/image";

import { VillaCatalogue } from "@/components/villas/villa-catalogue";
import { PageShell } from "@/components/shared/page-shell";
import { villaCatalogue } from "@/lib/villas-content";
import { createPageMetadata } from "@/lib/seo";

import "./villas.css";

export const metadata = createPageMetadata({
  title: "Villas",
  description:
    "Explore portfolio-backed Meadowlyn Grove villa plans and areas.",
  path: "/villas",
  image: "/media/meadowlyn-grove/villa.png",
});

export default function VillasPage() {
  return (
    <main className="villas-page">
      <section className="villas-hero" aria-labelledby="villas-title">
        <Image
          src="/media/meadowlyn-grove/villa.png"
          alt="Original fictional Meadowlyn Grove villa concept artwork"
          fill
          priority
          sizes="(max-width: 800px) 400vw, 120vw"
          quality={90}
        />
        <div className="villas-hero__shade" />
        <PageShell className="villas-hero__content">
          <p className="eyebrow">The residences</p>
          <h1 id="villas-title">
            Made for the way <em>you want to live.</em>
          </h1>
          <p>
            Explore a fictional villa concept created for this portfolio. Areas
            and features are sample data, not a real property offer.
          </p>
          <a href="#catalogue">
            Browse the catalogue <span aria-hidden="true">↓</span>
          </a>
        </PageShell>
      </section>

      <section
        className="villas-catalogue"
        id="catalogue"
        aria-labelledby="catalogue-title"
      >
        <PageShell>
          <header className="villas-catalogue__heading">
            <div>
              <p className="eyebrow">Portfolio concept plans</p>
              <h2 id="catalogue-title">Find the right starting point.</h2>
            </div>
            <p>
              Search and filter the fictional catalogue. Pricing and real-world
              availability are not part of this demonstration.
            </p>
          </header>
          <VillaCatalogue villas={villaCatalogue} />
        </PageShell>
      </section>

      <section className="plan-preview" aria-labelledby="plan-preview-title">
        <PageShell className="plan-preview__grid">
          <div>
            <p className="eyebrow">Across two levels</p>
            <h2 id="plan-preview-title">
              A plan that separates shared life from quieter moments.
            </h2>
            <p>
              The fictional concept shows 1,680 sq ft on the ground floor and
              1,120 sq ft on the first floor. These figures are illustrative.
            </p>
          </div>
          <figure>
            <Image
              src="/media/meadowlyn-grove/floorplan.png"
              alt="Illustrative fictional ground-floor villa concept plan"
              fill
              sizes="(max-width: 800px) 100vw, 44vw"
              quality={90}
            />
            <figcaption>Ground floor · 1,680 sq ft</figcaption>
          </figure>
          <figure>
            <Image
              src="/media/meadowlyn-grove/floorplan.png"
              alt="Illustrative fictional first-floor villa concept plan"
              fill
              sizes="(max-width: 800px) 100vw, 44vw"
              quality={90}
            />
            <figcaption>First floor · 1,120 sq ft</figcaption>
          </figure>
        </PageShell>
      </section>
    </main>
  );
}
