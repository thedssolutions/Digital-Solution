import Link from "next/link";
import { CampaignShowcase } from "@/components/Sections";
import HeroBackdrop from "@/components/HeroBackdrop";
import { getPageSections } from "@/lib/pageSections";
import { getPortfolioShowcase } from "@/lib/portfolio";
import { getSiteSettings } from "@/lib/siteSettings";

export const metadata = {
  title: "Social Media Marketing",
  description:
    "Social media strategy, creative content, community management and paid campaigns, planned around your business.",
};

export default async function SmmPage() {
  const [{ config }, sections, showcase] = await Promise.all([
    getSiteSettings(),
    getPageSections("smm"),
    getPortfolioShowcase(2),
  ]);
  const plansSection = sections.find(
    (section) => section.sectionKey === "plans",
  );
  const pillarsSection = sections.find(
    (section) => section.sectionKey === "pillars",
  );
  const faqsSection = sections.find((section) => section.sectionKey === "faqs");
  if (!Array.isArray(plansSection?.data?.plans)) {
    throw new Error("The SMM plans section is missing from the CMS.");
  }
  if (
    !Array.isArray(pillarsSection?.data?.pillars) ||
    !Array.isArray(faqsSection?.data?.faqs)
  ) {
    throw new Error("The SMM pillars or FAQs are missing from the CMS.");
  }
  const contentPillars = pillarsSection.data.pillars;
  const faqs = faqsSection.data.faqs;
  const plans = plansSection.data.plans.map((plan) => ({
    name: plan.title,
    price: plan.price,
    note: plan.billing_period,
    description: plan.description,
    features: plan.features
      .filter((feature) => feature.included !== false)
      .map((feature) => feature.label),
    popular: plan.is_featured,
    offerText: plan.offer_text,
  }));
  const phoneDigits = config.params.footer_phone.replace(/\D/g, "");
  const message = encodeURIComponent(
    "Hi, I would like to discuss social media marketing for my business.",
  );
  const heroVisuals = [
    {
      image:
        "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=800&q=80",
      label: "Social media campaign",
      position: "one",
    },
    {
      image:
        "https://images.unsplash.com/photo-1611262588024-d12430b98920?auto=format&fit=crop&w=800&q=80",
      label: "Social content strategy",
      position: "two",
    },
    {
      image:
        "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
      label: "Brand creative",
      position: "three",
    },
  ];

  return (
    <main className="smm-page">
      <section className="smm-hero">
        <HeroBackdrop />
        <div className="smm-hero-inner container">
          <div className="smm-hero-copy">
            <span className="smm-kicker">
              <i aria-hidden="true" /> SOCIAL MEDIA GROWTH
            </span>
            <h1>
              Show up with
              <br />
              <em>something to say.</em>
            </h1>
            <p>
              Build a recognisable social presence with a connected plan for
              content, community and paid campaigns—made to fit your brand and
              your goals.
            </p>
            <div className="smm-hero-actions">
              <a href="#smm-plans" className="smm-primary-link">
                Explore monthly plans <span aria-hidden="true">↓</span>
              </a>
              <a
                href={`https://wa.me/${phoneDigits}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="smm-secondary-link"
              >
                Chat on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="smm-hero-points">
              <span>
                <b>✓</b> Brand-led creative
              </span>
              <span>
                <b>✓</b> Clear monthly scope
              </span>
              <span>
                <b>✓</b> Useful reporting
              </span>
            </div>
          </div>
          <div
            className="smm-hero-visual"
            aria-label="Social media campaign previews"
          >
            <div className="smm-visual-backdrop" aria-hidden="true" />
            {heroVisuals.map((visual) => (
              <figure
                className={`smm-preview smm-preview-${visual.position}`}
                key={visual.image}
              >
                <img src={visual.image} alt={visual.label} />
                <figcaption>{visual.label}</figcaption>
              </figure>
            ))}
            <div className="smm-calendar-card">
              <span>CONTENT PLAN</span>
              <strong>
                One clear voice.
                <br />
                Every channel.
              </strong>
              <small>
                <i /> Ready to publish
              </small>
            </div>
            <span
              className="smm-social-bubble smm-bubble-one"
              aria-hidden="true"
            >
              ◎
            </span>
            <span
              className="smm-social-bubble smm-bubble-two"
              aria-hidden="true"
            >
              ▶
            </span>
          </div>
          <div className="smm-hero-rail">
            <span>STRATEGY</span>
            <i />
            <span>CONTENT</span>
            <i />
            <span>COMMUNITY</span>
            <i />
            <span>CAMPAIGNS</span>
          </div>
        </div>
      </section>

      <section className="smm-pillars section-sm">
        <div className="smm-pillar-grid container">
          {contentPillars.map((pillar, index) => (
            <article key={pillar.title}>
              <span className="smm-pillar-icon">{pillar.icon}</span>
              <small>0{index + 1} / WHAT WE DO</small>
              <h2>{pillar.title}</h2>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="smm-plans section" id="smm-plans">
        <div className="container">
          <div className="smm-section-heading">
            <span className="smm-section-kicker">SIMPLE MONTHLY PLANS</span>
            <h2>{plansSection.data.heading}</h2>
            <p>{plansSection.data.description}</p>
          </div>
          <div className="smm-plan-grid">
            {plans.map((plan) => (
              <article
                className={`smm-plan-card ${plan.popular ? "smm-plan-popular" : ""}`}
                key={plan.name}
              >
                {plan.popular && (
                  <span className="smm-popular-label">
                    {plan.offerText || "MOST POPULAR"}
                  </span>
                )}
                <span className="smm-plan-name">{plan.name}</span>
                <p className="smm-plan-description">{plan.description}</p>
                <div className="smm-plan-price">
                  <strong>{plan.price}</strong>
                  <span>{plan.note}</span>
                </div>
                <Link
                  href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                  className={
                    plan.popular
                      ? "smm-plan-cta smm-plan-cta-primary"
                      : "smm-plan-cta"
                  }
                >
                  Choose {plan.name} <span aria-hidden="true">→</span>
                </Link>
                <span className="smm-plan-includes">IN THIS PLAN</span>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <i aria-hidden="true">✓</i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          {/* <p className="smm-plan-note">
            Plans are starting scopes. Final deliverables depend on your
            requirements. Paid media spend, where applicable, is agreed
            separately.
          </p> */}
        </div>
      </section>

      <CampaignShowcase
        data={{
          ...showcase,
          title: "Creative in the wild",
          description:
            "A look at the campaign artwork and content concepts featured across our homepage showcase.",
        }}
      />

      <section className="smm-faq section">
        <div className="smm-faq-inner container">
          <div className="smm-section-heading">
            <span className="smm-section-kicker">GOOD TO KNOW</span>
            <h2>Questions before we start?</h2>
            <p>Get a clearer idea of how a social media engagement works.</p>
          </div>
          <div className="smm-faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="smm-contact-wrap container">
        <div className="smm-contact-banner">
          <div>
            <span>YOUR BRAND, WITH A STEADIER PRESENCE</span>
            <h2>Let&apos;s plan your next month of content.</h2>
            <p>
              Tell us what you want your social channels to do for your
              business.
            </p>
          </div>
          <Link className="smm-contact-button" href="/contact">
            Request a social plan <span aria-hidden="true">↗</span>
          </Link>
          <span className="smm-contact-orbit" aria-hidden="true">
            ◎
          </span>
        </div>
      </section>
    </main>
  );
}
