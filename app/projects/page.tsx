import type { Metadata } from "next";
import Link from "next/link";
import { FeatureCard, ProjectCard } from "@/components/ProjectCards";
import ProjectExplorer from "@/components/ProjectExplorer";
import ReviewNote from "@/components/ReviewNote";
import { featuredProjects, portfolioProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "SOP’s hospitality engagements, including Westin Nagpur and JW Marriott Dharamshala.",
};

export default function Projects() {
  const cards = Object.fromEntries(portfolioProjects.map((p) => [p.slug, <ProjectCard key={p.slug} p={p} />]));
  return (
    <>
      <section className="page-hero dark" data-index="04">
        <div className="container">
          <span className="eyebrow">Projects</span>
          <h1>New builds, expansions, renovations and conversions.</h1>
          <p className="lede">
            SOP engagements for owners and hospitality groups, as Development Manager or for design management and cost
            control.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Current priority projects</span>
            <h2>Westin Nagpur &amp; JW Marriott Dharamshala</h2>
          </div>
          <div className="featured-grid">
            {featuredProjects.map((p, i) => (
              <FeatureCard key={p.slug} p={p} priority={i === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="section ivory">
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">Portfolio</span>
              <h2 style={{ marginTop: 18 }}>All engagements.</h2>
            </div>
            <p className="lede">
              Including SOP’s role as consultant to DS Group across its hospitality portfolio.
            </p>
          </div>
          <ReviewNote
            items={[
              "No project areas were supplied — add each area with its unit before launch.",
              "Owner, architect and interior designer names come from the presentation. Confirm clients are happy to be named publicly.",
              "Confirm SOP has the rights to publish each image (some may belong to owners, architects or brands).",
            ]}
          />
          <ProjectExplorer
            projects={portfolioProjects.map(({ slug, phase, engagement }) => ({ slug, phase, engagement }))}
            cards={cards}
          />
          <p className="muted mt-m" style={{ fontSize: 14 }}>
            Projects handled by SOP’s principals in previous roles with other organisations are not listed here.
          </p>
          <div className="mt-m">
            <Link href="/contact" className="text-link">Discuss your project <span className="arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
