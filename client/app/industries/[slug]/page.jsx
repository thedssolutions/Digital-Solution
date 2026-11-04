import Link from "next/link";
import { notFound } from "next/navigation";
import config from "@/config/config.json";
import { industries, industryDemoNote } from "@/lib/industries";

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) return {};
  return {
    title: `Digital Marketing for ${industry.title}`,
    description: industry.summary,
  };
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();

  const phone = config.params.footer_phone;
  const phoneDigits = phone.replace(/\D/g, "");
  const phoneLink = phone.replace(/[^+\d]/g, "");
  const message = encodeURIComponent(`Hi, I run a ${industry.title.toLowerCase()} business and would like to discuss a growth plan.`);

  return (
    <main className="industry-detail-page">
      <div className="container">
        <nav className="industry-detail-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span><Link href="/industries">Industries</Link><span>/</span><strong aria-current="page">{industry.title}</strong>
        </nav>
        <Link className="industry-detail-back" href="/industries"><span aria-hidden="true">←</span> Back to all industries</Link>

        <section className="industry-detail-hero">
          <div className="industry-detail-main">
            <span className="industry-detail-category"><i aria-hidden="true" />{industry.category}</span>
            <div className="industry-detail-title-row"><span aria-hidden="true">{industry.icon}</span><h1>Digital marketing for {industry.title}</h1></div>
            <p>{industry.summary} We connect the right channels and messages into one clear path from discovery to enquiry.</p>
            <div className="industry-detail-actions">
              <a href={`https://wa.me/${phoneDigits}?text=${message}`} target="_blank" rel="noopener noreferrer" className="industry-whatsapp"><span aria-hidden="true">◉</span> Chat on WhatsApp <i aria-hidden="true">↗</i></a>
              <a href={`tel:${phoneLink}`} className="industry-call"><span aria-hidden="true">☎</span> Book a Call <i aria-hidden="true">→</i></a>
            </div>
          </div>
          <div className="industry-detail-side">
            <span className="industry-detail-side-icon" aria-hidden="true">{industry.icon}</span>
            <span className="industry-side-label">INDUSTRY PLAYBOOK</span>
            <strong>{industry.title}</strong>
            <span className="industry-side-foot">A focused approach for your sector <i aria-hidden="true">↗</i></span>
          </div>
        </section>

        <aside className="industry-demo-note"><span aria-hidden="true">ⓘ</span>{industryDemoNote}</aside>

        <section className="industry-detail-challenge">
          <div className="industry-section-title"><span>THE OPPORTUNITY</span><h2>Built around how {industry.title.toLowerCase()} grow</h2></div>
          <p>{industry.challenge}</p>
        </section>

        <section className="industry-playbook-section">
          <div className="industry-section-title"><span>A PRACTICAL STARTING POINT</span><h2>What a growth plan could focus on</h2><p>Choose the right mix after understanding your market, audience and current activity.</p></div>
          <div className="industry-channel-grid">
            {industry.channels.map((channel, index) => (
              <article key={channel}><span>0{index + 1}</span><i aria-hidden="true">↗</i><h3>{channel}</h3><p>Set up to support the way {industry.title.toLowerCase()} customers discover, compare and take action.</p></article>
            ))}
          </div>
        </section>

        <section className="industry-sample-plan">
          <div className="industry-sample-heading"><span className="industry-sample-badge">SAMPLE PLAN</span><h2>A campaign shaped for {industry.title.toLowerCase()}</h2><p>{industry.samplePlan}</p></div>
          <div className="industry-sample-steps"><span>DISCOVER</span><i aria-hidden="true" /><span>CONNECT</span><i aria-hidden="true" /><span>GROW</span></div>
        </section>

        <section className="industry-detail-contact">
          <div><span>LET&apos;S MAP YOUR NEXT STEP</span><h2>Ready to grow your {industry.title.toLowerCase()} business?</h2><p>Tell us where you want to go. We&apos;ll help make a practical plan to get there.</p></div>
          <a href={`https://wa.me/${phoneDigits}?text=${message}`} target="_blank" rel="noopener noreferrer" className="industry-whatsapp">Chat with our team <i aria-hidden="true">↗</i></a>
        </section>
        <div className="industry-detail-more"><Link href="/industries">← Explore all 89 industries</Link><Link href="/services">View services →</Link></div>
      </div>
    </main>
  );
}
