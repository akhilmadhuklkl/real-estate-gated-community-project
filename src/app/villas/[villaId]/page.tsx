import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ActionLink } from "@/components/shared/action-link";
import { PageShell } from "@/components/shared/page-shell";
import {
  getVillaById,
  villaCatalogue,
  villaDetailMedia,
  villaSpecifications,
} from "@/lib/villas-content";
import { createPageMetadata } from "@/lib/seo";

import "./villa-detail.css";

type Props = { params: Promise<{ villaId: string }> };

export function generateStaticParams() {
  return villaCatalogue.map((villa) => ({ villaId: villa.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const villa = getVillaById((await params).villaId);
  return villa
    ? createPageMetadata({
        title: villa.name,
        description: `${villa.totalAreaSqFt.toLocaleString("en-IN")} sq ft fictional portfolio villa concept.`,
        path: `/villas/${villa.id}`,
        image: villa.image,
      })
    : { title: "Villa not found" };
}

export default async function VillaDetailPage({ params }: Props) {
  const villa = getVillaById((await params).villaId);
  if (!villa) notFound();

  return (
    <main className="villa-detail">
      <section className="villa-detail__hero" aria-labelledby="villa-title">
        <Image
          src={villa.image}
          alt={villa.imageAlt}
          fill
          priority
          sizes="(max-width: 800px) 400vw, 120vw"
          quality={90}
        />
        <div className="villa-detail__shade" />
        <PageShell className="villa-detail__hero-copy">
          <Link href="/villas" className="villa-detail__back">
            ← All villas
          </Link>
          <p className="eyebrow">Original portfolio concept reference</p>
          <h1 id="villa-title">{villa.name}</h1>
          <div className="villa-detail__hero-meta">
            <strong>{villa.totalAreaSqFt.toLocaleString("en-IN")}</strong>
            <span>sq ft across {villa.levels} levels</span>
          </div>
        </PageShell>
      </section>

      <section
        className="villa-detail__overview"
        aria-labelledby="overview-title"
      >
        <PageShell className="villa-detail__overview-grid">
          <div>
            <p className="eyebrow">The residence</p>
            <h2 id="overview-title">
              Designed around air, light and daily rhythm.
            </h2>
          </div>
          <div>
            <p>
              This fictional villa concept demonstrates a detailed residence
              page. It is not a real property listing.
            </p>
            <dl>
              {villa.floorAreas.map((floor) => (
                <div key={floor.floor}>
                  <dt>{floor.floor}</dt>
                  <dd>{floor.area.toLocaleString("en-IN")} sq ft</dd>
                </div>
              ))}
            </dl>
            <p className="villa-detail__notice">
              All villa data is illustrative. Pricing and real-world
              availability are not represented.
            </p>
          </div>
        </PageShell>
      </section>

      <section
        className="villa-gallery"
        aria-label="Original villa concept artwork"
      >
        <PageShell className="villa-gallery__grid">
          {villaDetailMedia.map((media, index) => (
            <figure
              key={`${media.src}-${index}`}
              data-large={index === 0 || undefined}
            >
              <Image
                src={media.src}
                alt={media.alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 800px) 160vw, 64vw"
                    : "(max-width: 800px) 160vw, 50vw"
                }
                quality={90}
              />
              <figcaption>
                {String(index + 1).padStart(2, "0")} · Portfolio concept visual
              </figcaption>
            </figure>
          ))}
        </PageShell>
      </section>

      <section className="villa-plans" aria-labelledby="plans-title">
        <PageShell>
          <header>
            <p className="eyebrow">Floor plans</p>
            <h2 id="plans-title">Two considered levels.</h2>
            <p>
              Original illustrative plans created for the fictional portfolio
              concept. They are not construction drawings.
            </p>
          </header>
          <div className="villa-plans__grid">
            <figure>
              <Image
                src="/media/meadowlyn-grove/floorplan.png"
                alt="Fictional ground-floor villa concept plan"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                quality={90}
              />
              <figcaption>Ground floor · 1,680 sq ft</figcaption>
            </figure>
            <figure>
              <Image
                src="/media/meadowlyn-grove/floorplan.png"
                alt="Fictional first-floor villa concept plan"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                quality={90}
              />
              <figcaption>First floor · 1,120 sq ft</figcaption>
            </figure>
          </div>
        </PageShell>
      </section>

      <section className="villa-materials" aria-labelledby="materials-title">
        <PageShell>
          <header>
            <p className="eyebrow">Illustrative design notes</p>
            <h2 id="materials-title">Material choices, clearly referenced.</h2>
            <p>
              These sample materials and design notes are not contractual
              specifications.
            </p>
          </header>
          <div className="villa-materials__grid">
            {villaSpecifications.map((spec, index) => (
              <article key={spec.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{spec.category}</h3>
                <ul>
                  {spec.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </PageShell>
      </section>

      <section className="villa-detail__enquiry">
        <PageShell>
          <div>
            <p className="eyebrow">Explore the product</p>
            <h2>See how villa discovery works.</h2>
          </div>
          <ActionLink href="/portfolio" inverse>
            View the portfolio case study
          </ActionLink>
        </PageShell>
      </section>
    </main>
  );
}
