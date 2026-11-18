import { getContent } from "@/lib/nextContent";
import { getPortfolioProjects } from "@/lib/portfolio";
import HeroBackdrop from "@/components/HeroBackdrop";
import PortfolioGallery from "./PortfolioGallery";
import { getPageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const { data } = await getContent("case-study", "-index");
  return getPageMetadata("/our-portfolio", {
    title: "Our Work Gallery",
    description: data.description,
  });
}

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();

  return (
    <main className="portfolio-page">
      <section className="portfolio-hero">
        <HeroBackdrop />
        <div className="portfolio-hero-inner container">
          <div className="portfolio-intro">
            <span className="portfolio-eyebrow">
              <i aria-hidden="true" />
              SELECTED CREATIVE WORK
            </span>
            <h1>
              Ideas made
              <br />
              <em>impossible to miss.</em>
            </h1>
            <p>
              A collection of campaign concepts created for brands across
              jewellery, food, fashion, wellness, real estate and more.
            </p>
          </div>
          <div className="portfolio-count-card" aria-label={`${projects.length} projects`}>
            <span>THE PORTFOLIO</span>
            <strong>{String(projects.length).padStart(2, "0")}</strong>
            <small>creative concepts</small>
            <i aria-hidden="true">✳</i>
          </div>
        </div>
        <div className="portfolio-hero-rule container">
          <span>STRATEGY</span>
          <i aria-hidden="true" />
          <span>DESIGN</span>
          <i aria-hidden="true" />
          <span>CAMPAIGNS</span>
        </div>
      </section>

      <section
        className="portfolio-gallery container"
        aria-label="Our campaign projects"
      >
        <div className="portfolio-gallery-heading">
          <div>
            <span>MADE FOR THE FEED, BUILT FOR THE BRAND</span>
            <h2>Work that tells a story.</h2>
          </div>
          <p>Scroll through the concepts and find the one that catches your eye.</p>
        </div>
        {projects.length ? (
          <PortfolioGallery projects={projects} />
        ) : (
          <p className="portfolio-empty">New creative work is on its way.</p>
        )}
      </section>
    </main>
  );
}
