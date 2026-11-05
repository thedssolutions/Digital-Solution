import Link from "next/link";
import { notFound } from "next/navigation";
import config from "@/config/config.json";
import { getServices } from "@/lib/services";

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
  const service = (await getServices()).find((item) => item.slug === slug);
  if (!service) notFound();

  const phone = config.params.footer_phone;
  const phoneDigits = phone.replace(/\D/g, "");
  const phoneLink = phone.replace(/[^+\d]/g, "");
  const whatsappMessage = encodeURIComponent(
    `Hi, I'm interested in ${service.title}. Please share more details.`,
  );
  const capabilities = Array.isArray(service.capabilities)
    ? service.capabilities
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
    <main className="min-h-[70vh] pt-28 pb-20 text-[var(--ds-text)] max-[520px]:pt-[94px]">
      <div className="mx-auto px-8 xl:max-w-[1322px]">
        <nav
          className="mb-[18px] flex flex-wrap items-center gap-2 text-[0.78rem] text-[var(--ds-muted)] max-[640px]:mb-[17px] max-[640px]:text-[0.74rem]"
          aria-label="Breadcrumb"
        >
          <Link
            className="text-[var(--ds-primary)] no-underline hover:underline"
            href="/"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            className="text-[var(--ds-primary)] no-underline hover:underline"
            href="/services"
          >
            Services
          </Link>
          <span>/</span>
          <strong
            className="max-w-[44ch] overflow-hidden font-[650] text-ellipsis whitespace-nowrap text-[var(--ds-strong)]"
            aria-current="page"
          >
            {service.title}
          </strong>
        </nav>
        <Link
          className="mb-7 inline-flex items-center gap-[7px] rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-[14px] py-2 text-[0.78rem] font-bold text-[var(--ds-strong)] no-underline shadow-[0_3px_10px_color-mix(in_srgb,var(--ds-strong)_6%,transparent)] transition-[border-color,color,transform] duration-[160ms] hover:-translate-x-0.5 hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)] max-[520px]:mb-[18px]"
          href="/services"
        >
          <span className="text-base" aria-hidden="true">
            ←
          </span>{" "}
          Close &amp; Go Back
        </Link>

        <section className="relative overflow-hidden rounded-[22px] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-[clamp(26px,4vw,42px)] shadow-[0_18px_46px_color-mix(in_srgb,var(--ds-strong)_8%,transparent)] before:absolute before:inset-x-0 before:top-0 before:h-[5px] before:bg-[linear-gradient(90deg,var(--ds-primary),var(--ds-cyan),var(--ds-violet))] before:content-[''] max-[520px]:rounded-[17px] max-[520px]:p-[25px_20px]">
          <span className="mb-[22px] inline-flex items-center gap-[9px] text-[0.67rem] font-[850] tracking-[0.15em] text-[var(--ds-primary)] uppercase">
            <i
              className="h-px w-[26px] bg-[var(--ds-primary)]"
              aria-hidden="true"
            />
            {service.category || "OUR SERVICES"}
          </span>
          <div className="flex items-center gap-[17px] max-[520px]:items-start max-[520px]:gap-3">
            <span
              className="grid size-[58px] shrink-0 place-items-center rounded-[17px] border border-[color-mix(in_srgb,var(--ds-primary)_20%,var(--ds-border))] bg-[color-mix(in_srgb,var(--ds-primary)_9%,var(--ds-surface))] text-[2rem] max-[520px]:size-[45px] max-[520px]:rounded-[13px] max-[520px]:text-[1.55rem]"
              aria-hidden="true"
            >
              {service.icon || "✦"}
            </span>
            <h1 className="m-0 text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-[850] tracking-[-0.04em] text-[var(--ds-strong)] max-[520px]:text-[clamp(1.65rem,8vw,2.25rem)]">
              {service.title}
            </h1>
          </div>
          <p className="mt-[21px] mb-[23px] max-w-[850px] text-[clamp(0.96rem,1.3vw,1.08rem)] leading-[1.8] text-[var(--ds-text)] max-[520px]:mt-4 max-[520px]:text-[0.94rem]">
            {service.summary}
          </p>
          <div className="flex items-center justify-between gap-[25px] border-t border-[var(--ds-border)] pt-[22px] max-[760px]:flex-col max-[760px]:items-start">
            <div>
              <span className="mb-1.5 block text-[0.65rem] font-[850] tracking-[0.11em] text-[var(--ds-muted)]">
                PRICE RANGE
              </span>
              <strong className="text-[clamp(1.35rem,2.4vw,1.8rem)] font-[850] tracking-[-0.025em] text-[var(--ds-primary)]">
                {service.price || "Custom quote"}
              </strong>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3 max-[760px]:justify-start max-[520px]:w-full">
              <a
                className="inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-full bg-[#168b55] px-[17px] text-[0.78rem] font-extrabold text-[#fff] no-underline shadow-[0_6px_15px_rgb(8_20_40_/_12%)] transition-[transform,filter,box-shadow] duration-[160ms] hover:-translate-y-0.5 hover:shadow-[0_9px_19px_rgb(8_20_40_/_18%)] hover:brightness-110 max-[520px]:flex-[1_1_100%]"
                href={`https://wa.me/${phoneDigits}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="size-[17px] fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.58 0 .26 5.32.26 11.86c0 2.09.55 4.13 1.6 5.93L.16 24l6.37-1.67a11.9 11.9 0 0 0 5.59 1.42h.01c6.54 0 11.86-5.32 11.86-11.86a11.8 11.8 0 0 0-3.47-8.41ZM12.13 21.73a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.78.99 1.01-3.69-.23-.38a9.84 9.84 0 0 1-1.51-5.2c0-5.46 4.45-9.91 9.92-9.91 2.65 0 5.14 1.03 7.02 2.91a9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
                </svg>
                Chat on WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a
                className="inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-full bg-[var(--ds-strong)] px-[17px] text-[0.78rem] font-extrabold text-[#fff] no-underline shadow-[0_6px_15px_rgb(8_20_40_/_12%)] transition-[transform,filter,box-shadow] duration-[160ms] hover:-translate-y-0.5 hover:shadow-[0_9px_19px_rgb(8_20_40_/_18%)] hover:brightness-110 max-[520px]:flex-[1_1_100%]"
                href={`tel:${phoneLink}`}
              >
                <svg
                  className="size-[17px] fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
                </svg>
                Book a Call <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="pt-[70px] max-[520px]:pt-[60px]" id="included">
          <div className="mb-6 max-w-[700px]">
            <span className="text-[0.66rem] font-[850] tracking-[0.12em] text-[var(--ds-primary)]">
              BUILT AROUND YOUR GOALS
            </span>
            <h2 className="my-2 text-[clamp(1.7rem,3vw,2.35rem)] leading-[1.15] font-[820] tracking-[-0.035em] text-[var(--ds-strong)]">
              What we can work on together
            </h2>
            <p className="m-0 leading-[1.7] text-[var(--ds-muted)]">
              Every engagement is shaped to fit your business and the outcomes
              you want to reach.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-[14px] max-[760px]:grid-cols-2 max-[520px]:grid-cols-1">
            {capabilities.length ? (
              capabilities.map((capability, index) => (
                <article
                  className="relative min-h-[145px] rounded-[17px] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 max-[520px]:min-h-[115px]"
                  key={capability}
                >
                  <span className="text-[0.7rem] font-[850] tracking-[0.08em] text-[var(--ds-primary)]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-[22px] mr-[25px] mb-0 text-base leading-[1.4] font-[730] text-[var(--ds-strong)]">
                    {capability}
                  </h3>
                  <i
                    className="absolute top-[18px] right-[18px] text-[1.1rem] text-[var(--ds-cyan)] not-italic"
                    aria-hidden="true"
                  >
                    ↗
                  </i>
                </article>
              ))
            ) : (
              <article className="relative min-h-[145px] rounded-[17px] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 max-[520px]:min-h-[115px]">
                <span className="text-[0.7rem] font-[850] tracking-[0.08em] text-[var(--ds-primary)]">
                  01
                </span>
                <h3 className="mt-[22px] mr-[25px] mb-0 text-base leading-[1.4] font-[730] text-[var(--ds-strong)]">
                  Scope and deliverables tailored to your needs
                </h3>
                <i
                  className="absolute top-[18px] right-[18px] text-[1.1rem] text-[var(--ds-cyan)] not-italic"
                  aria-hidden="true"
                >
                  ↗
                </i>
              </article>
            )}
          </div>
        </section>

        <section className="grid grid-cols-[minmax(220px,0.8fr)_minmax(0,1.2fr)] items-start gap-[30px] pt-[70px] max-[760px]:grid-cols-1 max-[760px]:gap-[10px] max-[520px]:pt-[60px]">
          <div className="mb-6 max-w-[700px]">
            <span className="text-[0.66rem] font-[850] tracking-[0.12em] text-[var(--ds-primary)]">
              HOW WE WORK
            </span>
            <h2 className="my-2 text-[clamp(1.7rem,3vw,2.35rem)] leading-[1.15] font-[820] tracking-[-0.035em] text-[var(--ds-strong)]">
              A clear path from start to progress
            </h2>
          </div>
          <div className="grid gap-[10px]">
            {processSteps.map((step) => (
              <article
                className="grid grid-cols-[40px_110px_1fr] items-center gap-3 border-b border-[var(--ds-border)] py-[14px] max-[520px]:grid-cols-[35px_1fr]"
                key={step.number}
              >
                <span className="text-[0.72rem] font-[850] text-[var(--ds-primary)]">
                  {step.number}
                </span>
                <h3 className="m-0 text-[0.95rem] font-[750] text-[var(--ds-strong)]">
                  {step.title}
                </h3>
                <p className="m-0 text-[0.84rem] leading-[1.55] text-[var(--ds-muted)] max-[520px]:col-start-2">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-[0.8fr_1.2fr] gap-[30px] pt-[70px] max-[760px]:grid-cols-1 max-[760px]:gap-[10px] max-[520px]:pt-[60px]">
          <div className="mb-6 max-w-[700px]">
            <span className="text-[0.66rem] font-[850] tracking-[0.12em] text-[var(--ds-primary)]">
              COMMON QUESTIONS
            </span>
            <h2 className="my-2 text-[clamp(1.7rem,3vw,2.35rem)] leading-[1.15] font-[820] tracking-[-0.035em] text-[var(--ds-strong)]">
              Good to know
            </h2>
          </div>
          <div className="border-t border-[var(--ds-border)]">
            {faqs.map((faq) => (
              <details
                className="group border-b border-[var(--ds-border)]"
                key={faq.question}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-[15px] py-[17px] text-[0.93rem] font-[720] text-[var(--ds-strong)] marker:hidden">
                  {faq.question}
                  <span
                    className="text-[1.3rem] font-normal text-[var(--ds-primary)] transition-transform duration-[160ms] group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-0 mr-[25px] mb-[17px] text-[0.88rem] leading-[1.7] text-[var(--ds-muted)]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
