import Link from "next/link";
import { notFound } from "next/navigation";
import config from "@/config/config.json";
import { industries } from "@/lib/industries";
import { services } from "@/lib/websiteContent";

const featuredServices = services.slice(0, 6);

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
  const message = encodeURIComponent(
    `Hi, I run a ${industry.title.toLowerCase()} business and would like to discuss a growth plan.`,
  );
  const opportunityCards = [
    { title: "Industry challenge", content: industry.challenge },
    ...industry.channels.map((channel, index) => ({
      title: `Growth focus 0${index + 1}`,
      content: channel,
    })),
  ];

  return (
    <main className="min-h-[70vh] pt-[102px] pb-[50px] text-[var(--ds-text)] [background:radial-gradient(ellipse_at_50%_0,color-mix(in_srgb,var(--ds-primary)_7%,transparent),transparent_460px),var(--ds-bg)] max-[520px]:pt-[91px] max-[520px]:pb-9">
      <div className="mx-auto w-full px-8 xl:max-w-[82.625rem]">
        <nav
          className="mb-[18px] flex flex-wrap items-center gap-2 text-[0.82rem] leading-[1.5] text-[var(--ds-muted)]"
          aria-label="Breadcrumb"
        >
          <Link
            className="font-[700] text-[var(--ds-primary)] no-underline"
            href="/industries"
          >
            Industries
          </Link>
          <span aria-hidden="true">›</span>
          <strong className="text-[var(--ds-strong)]" aria-current="page">
            {industry.title} Hub
          </strong>
        </nav>
        <section className="grid grid-cols-[84px_minmax(0,1fr)] items-start gap-[22px] rounded-[20px] border border-t-[5px] border-[var(--ds-border)] border-t-[var(--ds-primary)] bg-[var(--ds-surface)] p-[clamp(22px,3.5vw,34px)] shadow-[0_7px_22px_color-mix(in_srgb,var(--ds-strong)_5%,transparent)] max-[520px]:grid-cols-1 max-[520px]:gap-[15px] max-[520px]:p-5">
          <span
            className="grid size-[84px] place-items-center rounded-[18px] border border-[var(--ds-border)] bg-[color-mix(in_srgb,var(--ds-primary)_5%,var(--ds-bg))] text-[2.5rem] max-[520px]:size-16 max-[520px]:rounded-[14px] max-[520px]:text-[2rem]"
            aria-hidden="true"
          >
            {industry.icon}
          </span>
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="rounded-full border border-[color-mix(in_srgb,#a73737_13%,transparent)] bg-[color-mix(in_srgb,#a73737_7%,var(--ds-surface))] px-[11px] py-1.5 text-[0.72rem] font-[800] text-[#a73737] dark:border-[color-mix(in_srgb,#fca5a5_26%,transparent)] dark:bg-[color-mix(in_srgb,#a73737_18%,var(--ds-surface))] dark:text-[#fca5a5]">
                {industry.category}
              </span>
              <span className="rounded-full border border-[color-mix(in_srgb,var(--ds-primary)_12%,transparent)] bg-[color-mix(in_srgb,var(--ds-primary)_7%,var(--ds-surface))] px-[11px] py-1.5 text-[0.72rem] font-[800] text-[var(--ds-primary)]">
                Industry-specific strategy
              </span>
              <span className="rounded-full border border-[color-mix(in_srgb,var(--ds-primary)_12%,transparent)] bg-[color-mix(in_srgb,var(--ds-primary)_7%,var(--ds-surface))] px-[11px] py-1.5 text-[0.72rem] font-[800] text-[var(--ds-primary)]">
                Growth focused
              </span>
            </div>
            <h1 className="m-0 max-w-[900px] text-[clamp(2rem,3.7vw,3rem)] leading-[1.05] font-[850] tracking-[-0.045em] text-[var(--ds-strong)] max-[520px]:text-[clamp(1.9rem,9vw,2.5rem)]">
              Digital Marketing for {industry.title}
            </h1>
            <p className="mt-3 mb-[17px] max-w-[760px] text-base leading-[1.7] text-[var(--ds-muted)]">
              {industry.summary}
            </p>
            <a
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[linear-gradient(100deg,#24c96b,#0b927a)] px-[18px] text-[0.84rem] font-[800] text-[#052e1b] no-underline shadow-[0_5px_14px_rgb(22_163_91_/_22%)] transition-[transform,box-shadow] duration-[160ms] hover:-translate-y-0.5 hover:shadow-[0_8px_19px_rgb(22_163_91_/_28%)] max-[520px]:text-[0.8rem]"
              href={`https://wa.me/${phoneDigits}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Discuss a growth plan on WhatsApp{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="mt-4 rounded-[20px] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-[23px] py-[21px] shadow-[0_7px_22px_color-mix(in_srgb,var(--ds-strong)_5%,transparent)] max-[520px]:p-[17px]">
          <h2 className="mb-2 text-[1.2rem] font-[820] text-[var(--ds-strong)] max-[520px]:text-[1.08rem]">
            Industry Overview — {industry.title}
          </h2>
          <p className="m-0 text-[0.92rem] leading-[1.75] text-[var(--ds-muted)] max-[520px]:text-[0.84rem]">
            {industry.challenge} {industry.summary}
          </p>
        </section>

        <section className="mt-4 rounded-[19px] border border-[color-mix(in_srgb,#eab85b_25%,var(--ds-border))] bg-[color-mix(in_srgb,#fff5df_38%,var(--ds-surface))] p-[19px] max-[520px]:p-[17px] dark:border-[color-mix(in_srgb,#eab85b_30%,var(--ds-border))] dark:bg-[color-mix(in_srgb,#eab85b_10%,var(--ds-surface))]">
          <h2 className="mb-[13px] text-[1.1rem] font-[820] text-[var(--ds-strong)]">
            Growth opportunities for {industry.title}
          </h2>
          <div className="grid grid-cols-4 gap-[10px] max-[760px]:grid-cols-2">
            {opportunityCards.map((card, index) => (
              <article
                className="min-w-0 rounded-[13px] border border-[color-mix(in_srgb,var(--ds-primary)_24%,var(--ds-border))] bg-[var(--ds-surface)] p-[13px]"
                key={card.title}
              >
                <span className="text-[0.72rem] font-[850] tracking-[0.09em] text-[var(--ds-primary)]">
                  0{index + 1}
                </span>
                <h3 className="my-[6px] text-[0.9rem] leading-[1.3] font-[800] text-[var(--ds-strong)] max-[520px]:text-[0.86rem]">
                  {card.title}
                </h3>
                <p className="m-0 text-[0.82rem] leading-[1.6] text-[var(--ds-muted)] max-[520px]:text-[0.84rem]">
                  {card.content}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="pt-[39px]">
          <div className="mb-5 text-center">
            <span className="text-[0.72rem] font-[850] tracking-[0.12em] text-[var(--ds-primary)]">
              OUR SERVICES
            </span>
            <h2 className="my-2 text-[clamp(1.55rem,2.7vw,2.15rem)] font-[850] tracking-[-0.035em] text-[var(--ds-strong)] max-[520px]:text-2xl">
              Tailored Growth Engines for {industry.title}
            </h2>
            <p className="m-0 text-[0.92rem] leading-[1.6] text-[var(--ds-muted)] max-[520px]:text-[0.86rem]">
              Build a practical plan around the channels and services that fit
              your business.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-[15px] max-[520px]:grid-cols-2 max-[520px]:gap-[10px]">
            {featuredServices.map((service) => (
              <Link
                className="group flex min-h-[220px] min-w-0 flex-col items-start rounded-[17px] border border-t-[3px] border-[var(--ds-border)] border-t-[var(--ds-primary)] bg-[var(--ds-surface)] p-[19px] text-[var(--ds-text)] no-underline shadow-[0_5px_16px_color-mix(in_srgb,var(--ds-strong)_5%,transparent)] transition-[transform,border-color,box-shadow] duration-[160ms] hover:-translate-y-[3px] hover:border-[color-mix(in_srgb,var(--ds-primary)_38%,var(--ds-border))] hover:shadow-[0_10px_24px_color-mix(in_srgb,var(--ds-primary)_11%,transparent)] nth-[3n]:border-t-[#ef654f] nth-[3n+2]:border-t-[var(--ds-cyan)] max-[520px]:min-h-[205px] max-[520px]:p-[13px]"
                href={`/services/${service.slug}`}
                key={service.slug}
              >
                <span
                  className="grid size-[42px] place-items-center rounded-xl bg-[color-mix(in_srgb,var(--ds-primary)_8%,var(--ds-surface))] text-[1.35rem]"
                  aria-hidden="true"
                >
                  {service.icon}
                </span>
                <h3 className="mt-[14px] mb-[7px] text-[1.08rem] leading-[1.35] font-[820] text-[var(--ds-strong)] max-[520px]:text-[0.98rem]">
                  {service.title}
                </h3>
                <p className="mb-[14px] line-clamp-3 overflow-hidden text-[0.88rem] leading-[1.65] text-[var(--ds-muted)] max-[520px]:text-[0.8rem]">
                  {service.summary}
                </p>
                <span className="mt-auto flex w-full items-center justify-between gap-2 border-t border-[var(--ds-border)] pt-[11px] text-[0.8rem] font-[800] text-[var(--ds-primary)] max-[520px]:text-[0.74rem]">
                  Explore service <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <a
          className="mt-5 flex min-h-[52px] items-center justify-center gap-[10px] rounded-full bg-[linear-gradient(100deg,#24c96b,#0b927a)] px-5 py-[10px] text-center text-[0.88rem] leading-[1.4] font-[850] text-[#052e1b] no-underline shadow-[0_6px_17px_rgb(22_163_91_/_22%)] transition-[transform,box-shadow] duration-[160ms] hover:-translate-y-0.5 hover:shadow-[0_8px_19px_rgb(22_163_91_/_28%)] max-[520px]:text-[0.8rem]"
          href={`https://wa.me/${phoneDigits}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Request a Digital Marketing Proposal for {industry.title} on WhatsApp
          <span aria-hidden="true">↗</span>
        </a>
        <div className="mt-[17px] flex justify-between gap-3 max-[520px]:flex-wrap">
          <Link
            className="text-[0.82rem] font-[750] text-[var(--ds-primary)] no-underline hover:underline"
            href="/industries"
          >
            ← Explore all industries
          </Link>
          <Link
            className="text-[0.82rem] font-[750] text-[var(--ds-primary)] no-underline hover:underline"
            href="/services"
          >
            View all services →
          </Link>
        </div>
      </div>
    </main>
  );
}
