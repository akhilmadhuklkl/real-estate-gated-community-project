import Image from "next/image";
import Link from "next/link";

import { createPageMetadata } from "@/lib/seo";

import "./portfolio.css";

export const metadata = createPageMetadata({
  title: "Portfolio case study",
  description:
    "Explore the design and product decisions behind the fictional Meadowlyn Grove community experience.",
  path: "/portfolio",
  image: "/media/meadowlyn-grove/hero.png",
});

const highlights = [
  [
    "Responsive product",
    "A complete community discovery experience for desktop and mobile.",
  ],
  [
    "Grounded assistant",
    "Retrieval-backed answers with citations and clear uncertainty handling.",
  ],
  [
    "Visual previews",
    "Relevant villa, plan, gallery, and location content alongside answers.",
  ],
  [
    "Safety by design",
    "Guardrails for missing evidence, risky claims, and privacy-sensitive requests.",
  ],
];

export default function PortfolioPage() {
  return (
    <main className="portfolio-page">
      <section className="portfolio-hero">
        <Image
          src="/media/meadowlyn-grove/hero.png"
          alt="Original concept artwork of Meadowlyn Grove villas within a landscaped setting"
          fill
          priority
          sizes="(max-width: 800px) 400vw, 120vw"
          quality={90}
        />
        <div className="portfolio-hero__shade" />
        <div className="portfolio-hero__content shell">
          <p className="eyebrow">Independent product portfolio</p>
          <h1>A thoughtful way to explore community living.</h1>
          <p>
            Meadowlyn Grove is a fictional concept showcasing responsive product
            design and a helpful property guide with clear, relevant
            information.
          </p>
          <Link className="portfolio-hero__link" href="/#assistant">
            Explore the experience <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="portfolio-overview shell">
        <div className="portfolio-overview__intro">
          <p className="eyebrow">The work</p>
          <h2>Property discovery, with a helpful guide built in.</h2>
          <p>
            The product turns a villa community concept into an explorable
            digital experience. Visitors can browse the homes and shared spaces,
            then ask the assistant questions and see relevant content alongside
            its response.
          </p>
        </div>
        <div className="portfolio-highlights">
          {highlights.map(([title, detail], index) => (
            <article className="portfolio-highlight" key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-demo-note">
        <div className="shell">
          <p className="eyebrow">Demo disclosure</p>
          <h2>A portfolio concept, not a property listing.</h2>
          <p>
            Community details, measurements, distances, and contacts are
            fictional. The enquiry form does not send or save submissions. No
            real estate is offered for sale through this application.
          </p>
          <Link href="/privacy">
            Read the privacy notes <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
