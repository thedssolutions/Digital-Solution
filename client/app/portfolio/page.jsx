import Link from "next/link";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, RichText } from "@/components/Content";
import { Testimonials, CampaignShowcase } from "@/components/Sections";
import { showcaseData } from "@/lib/homeMarqueeData";

export async function generateMetadata() {
  const { data } = await getContent("case-study", "-index");
  return { title: "Our Work", description: data.description };
}

export default async function PortfolioPage() {
  const [entries, testimonials] = await Promise.all([
    getContentCollection("case-study"),
    getContent("sections", "testimonial"),
  ]);
  const studies = entries.sort((a, b) => new Date(b.data.date ?? 0) - new Date(a.data.date ?? 0));
  const featuredImages = [
    { src: "/images/showcase/card_4.svg", alt: "Fashion campaign creative" },
    { src: "/images/showcase/card_7.svg", alt: "Education campaign creative" },
    { src: "/images/showcase/card_13.svg", alt: "Real estate campaign creative" },
  ];

  return (
    <>
      <main className="work-page">
        <section className="work-hero">
          <div className="container work-hero-inner">
            <div className="work-hero-copy">
              <span className="work-kicker"><i aria-hidden="true" /> OUR WORK</span>
              <h1>Good work should<br /><em>speak for itself.</em></h1>
              <p>Explore the creative campaigns and client stories behind the work. A shared gallery from our homepage brings every showcase piece together here.</p>
              <div className="work-hero-actions"><a href="#campaign-gallery" className="work-primary-link">Explore the gallery <span aria-hidden="true">↓</span></a><Link href="/contact" className="work-secondary-link">Start a project <span aria-hidden="true">↗</span></Link></div>
            </div>
            <div className="work-hero-collage" aria-label="Campaign creative previews">
              <div className="work-collage-orbit" aria-hidden="true" />
              {featuredImages.map((image, index) => <div className={`work-collage-image work-collage-image-${index + 1}`} key={image.src}><img src={image.src} alt={image.alt} /></div>)}
              <span className="work-collage-tag">IDEAS, MADE VISIBLE <b>✦</b></span>
            </div>
            <div className="work-hero-footer"><span>CAMPAIGNS</span><i /><span>CREATIVE</span><i /><span>CLIENT STORIES</span><i /><span>GROWTH</span></div>
          </div>
        </section>

        <section id="campaign-gallery" className="work-showcase-wrap">
          <CampaignShowcase data={{ ...showcaseData, title: "Live Campaign Showcase", description: "The same campaign gallery featured on our homepage—browse the work, pause a row, and open any creative to view it larger." }} />
        </section>

        <section className="work-case-section section">
          <div className="container">
            <div className="work-section-heading"><div><span className="work-section-kicker">BEHIND THE CREATIVE</span><h2>Client stories &amp; case studies</h2><p>See the brief, the work and the outcomes documented in each project story.</p></div><span className="work-case-count">{studies.length} PROJECT STORIES</span></div>
            <div className="work-case-grid">
              {studies.map((study, index) => (
                <article className="work-case-card" key={study.id}>
                  <Link className="work-case-image" href={`/case-study/${study.id}`} aria-label={`Open ${study.data.title}`}><img src={study.data.thumbnail ?? study.data.image} alt={study.data.title} loading="lazy" /><span>{study.data.badge || "CASE STUDY"}</span></Link>
                  <div className="work-case-content"><span className="work-case-number">CASE STUDY / {String(index + 1).padStart(2, "0")}</span><h3><Link href={`/case-study/${study.id}`}><RichText>{study.data.title}</RichText></Link></h3><p>{study.data.description}</p><div className="work-case-stats">{study.data.stats?.slice(0, 2).map((stat) => <span key={stat.label}><strong>{stat.value}</strong><small>{stat.label}</small></span>)}</div><Link className="work-case-link" href={`/case-study/${study.id}`}>Read the story <span aria-hidden="true">↗</span></Link></div>
                </article>
              ))}
            </div>
            {studies.length === 0 && <p className="work-no-cases">New client stories are on the way.</p>}
          </div>
        </section>
      </main>
      <Testimonials data={testimonials.data} />
      <CallToAction />
    </>
  );
}
