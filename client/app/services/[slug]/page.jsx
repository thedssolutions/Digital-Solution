import Link from "next/link";
import { notFound } from "next/navigation";
import { getServices } from "@/lib/services";
import { getSiteSettings } from "@/lib/siteSettings";

export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getServices()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = (await getServices()).find((item) => item.slug === slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

const processSteps = [
  {
    number: "01",
    title: "Understand",
    text: "We learn about your audience, goals and current setup.",
  },
  {
    number: "02",
    title: "Plan",
    text: "We agree on the right scope, deliverables and measures.",
  },
  {
    number: "03",
    title: "Deliver",
    text: "We do the work, share progress and refine it with you.",
  },
];

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const services = await getServices();
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const { config } = await getSiteSettings();
  const phone = config.params.footer_phone;
  const phoneDigits = (config.params.footer_phone_secondary || phone).replace(
    /\D/g,
    "",
  );
  const phoneLink = phone.replace(/[^+\d]/g, "");
  const whatsappMessage = encodeURIComponent(
    `Hi, I'm interested in ${service.title}. Please share more details.`,
  );
  const capabilities = Array.isArray(service.capabilities)
    ? service.capabilities
    : [];
  const relatedSeoServices = service.isCategoryOverview
    ? services.filter(
        (item) =>
          item.category === service.category &&
          item.slug !== service.slug &&
          !item.isCategoryOverview,
      )
    : [];
  const faqs =
    Array.isArray(service.faqs) && service.faqs.length
      ? service.faqs
      : [
          {
            question: "How do we get started?",
            answer:
              "Contact our team and tell us what you are looking to achieve. We will discuss the scope, timeline and next steps before work begins.",
          },
          {
            question: "Can the service be tailored to my business?",
            answer:
              "Yes. We shape the deliverables around your audience, goals and priorities, then agree the plan with you.",
          },
          {
            question: "How will we track progress?",
            answer:
              "We agree on useful progress measures at the start and keep you updated throughout the engagement.",
          },
        ];

  return (
    <main className="service-detail-page">
      <div className="container">
        <nav className="service-detail-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/services">Services</Link>
          <span>/</span>
          <strong aria-current="page">{service.title}</strong>
        </nav>
        <Link className="service-detail-back" href="/services">
          <span aria-hidden="true">←</span> Close &amp; Go Back
        </Link>

        <section className="service-overview-card">
          <span className="service-overview-category">
            <i aria-hidden="true" />
            {service.category || "OUR SERVICES"}
          </span>
          <div className="service-overview-heading">
            <span className="service-overview-icon" aria-hidden="true">
              {service.icon || "✦"}
            </span>
            <h1>{service.title}</h1>
          </div>
          <p className="service-overview-summary">{service.summary}</p>
          <div className="service-overview-bottom">
            <div className="service-overview-price">
              <span>PRICE RANGE</span>
              <strong>{service.price || "Custom quote"}</strong>
            </div>
            <div className="service-overview-actions">
              <a
                className="service-whatsapp-button"
                href={`https://wa.me/${phoneDigits}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.58 0 .26 5.32.26 11.86c0 2.09.55 4.13 1.6 5.93L.16 24l6.37-1.67a11.9 11.9 0 0 0 5.59 1.42h.01c6.54 0 11.86-5.32 11.86-11.86a11.8 11.8 0 0 0-3.47-8.41ZM12.13 21.73a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.78.99 1.01-3.69-.23-.38a9.84 9.84 0 0 1-1.51-5.2c0-5.46 4.45-9.91 9.92-9.91 2.65 0 5.14 1.03 7.02 2.91a9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
                </svg>
                Chat on WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a className="service-call-button" href={`tel:${phoneLink}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
                </svg>
                Book a Call <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {service.content ? (
          <section
            className="service-source-content"
            dangerouslySetInnerHTML={{ __html: service.content }}
          />
        ) : (
          <>
            <section className="service-detail-included" id="included">
              <div className="service-detail-section-heading">
                <span>BUILT AROUND YOUR GOALS</span>
                <h2>What we can work on together</h2>
                <p>
                  Every engagement is shaped to fit your business and the
                  outcomes you want to reach.
                </p>
              </div>
              <div className="service-detail-capabilities">
                {capabilities.length ? (
                  capabilities.map((capability, index) => (
                    <article key={capability}>
                      <span>0{index + 1}</span>
                      <h3>{capability}</h3>
                      <i aria-hidden="true">↗</i>
                    </article>
                  ))
                ) : (
                  <article>
                    <span>01</span>
                    <h3>Scope and deliverables tailored to your needs</h3>
                    <i aria-hidden="true">↗</i>
                  </article>
                )}
              </div>
            </section>

            <section className="service-detail-process">
              <div className="service-detail-section-heading">
                <span>HOW WE WORK</span>
                <h2>A clear path from start to progress</h2>
              </div>
              <div className="service-detail-steps">
                {processSteps.map((step) => (
                  <article key={step.number}>
                    <span>{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="service-detail-faq">
              <div className="service-detail-section-heading">
                <span>COMMON QUESTIONS</span>
                <h2>Good to know</h2>
              </div>
              <div className="service-detail-faq-list">
                {faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>
                      {faq.question}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </>
        )}

        {relatedSeoServices.length > 0 && (
          <section className="service-related-services">
            <div className="service-detail-section-heading">
              <span>EXPLORE SEO SERVICES</span>
              <h2>Find the right SEO support</h2>
            </div>
            <div className="service-related-services-grid">
              {relatedSeoServices.map((item) => (
                <Link
                  className="service-related-card"
                  href={`/services/${item.slug}`}
                  key={item.slug}
                >
                  <span>{item.icon || "✦"}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <strong>
                    View service <i aria-hidden="true">→</i>
                  </strong>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
