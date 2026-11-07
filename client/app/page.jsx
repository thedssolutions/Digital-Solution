import Link from "next/link";
import { marked } from "marked";
import { getContent } from "@/lib/nextContent";
import { CallToAction, RichText, SmartLink } from "@/components/Content";
import { getBlogPosts } from "@/lib/blog";
import {
  BusinessNeeds,
  CampaignShowcase,
  ClientVoices,
  Comparison,
  FAQ,
  Story,
  TrustedBrands,
} from "@/components/Sections";
import LeadGenerationForm from "@/components/LeadGenerationForm";
import PricingPlans from "@/components/PricingPlans";
import VideoShowcase from "@/components/VideoShowcase";
import BlogCardMeta from "@/components/BlogCardMeta";
import { getPortfolioShowcase } from "@/lib/portfolio";
import { getSiteSettings } from "@/lib/siteSettings";

export const metadata = {
  title: "Digital Marketing, Websites & SEO",
  description:
    "DS Solution helps ambitious businesses grow with digital marketing, website development, branding, SEO and performance campaigns.",
};

function Heading({ children }) {
  return (
    <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:w-10/12">
      {children}
    </h2>
  );
}

export default async function HomePage() {
  const { data } = await getContent("homepage", "-index");
  const [
    businessNeeds,
    comparison,
    ourStory,
    testimonials,
    brands,
    faq,
    pricing,
    posts,
    showcase,
    siteSettings,
  ] = await Promise.all([
    getContent("sections", "business-needs"),
    getContent("sections", "comparison-row"),
    getContent("sections", "our-story"),
    getContent("sections", "testimonial"),
    getContent("sections", "brands"),
    getContent("sections", "faq"),
    getContent("pricing", "-index"),
    getBlogPosts(),
    getPortfolioShowcase(),
    getSiteSettings(),
  ]);
  const home = data;
  const latestPosts = posts
    .sort((a, b) => new Date(b.data.date ?? 0) - new Date(a.data.date ?? 0))
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden py-30 lg:pt-40 lg:pb-37 xl:pt-50">
        <div className="relative mx-auto px-8 xl:max-w-330.5!">
          <div className="absolute top-0 left-0 w-full">
            <div className="h-100 w-full -translate-y-10 overflow-hidden">
              <canvas className="heroSporeCanvas w-full" />
            </div>
          </div>
          <div className="flex flex-wrap justify-center">
            <div className="relative mb-20 w-full text-center">
              <h1 className="[&_strong]:text-primary mx-auto mb-8 lg:w-9/12">
                <RichText>{home.banner.title}</RichText>
              </h1>
              <p className="mx-auto mb-10 lg:w-6/12">{home.banner.content}</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <SmartLink
                  className="inline-block cursor-pointer rounded-full bg-[linear-gradient(0deg,var(--color-primary-light)_0%,var(--color-primary)_100%)] px-8 py-3 font-normal !text-white capitalize transition select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125 hover:transition-all hover:duration-300 hover:ease-[ease]"
                  href={home.banner.button_primary.link}
                >
                  {home.banner.button_primary.label}
                </SmartLink>
                <SmartLink
                  className="border-text text-text-light hover:border-primary hover:bg-primary inline-block cursor-pointer rounded-full border-[1.5px] bg-transparent px-8 py-3 font-normal capitalize transition-all duration-300 select-none hover:text-white hover:shadow-[0_0_15px_var(--color-primary)]"
                  href={home.banner.button_secondary.link}
                >
                  {home.banner.button_secondary.label}
                </SmartLink>
              </div>
            </div>
            <div className="w-full">
              <div className="flex w-full justify-center perspective-near xl:perspective-dramatic">
                <VideoShowcase />
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute top-0 left-1/2 -z-20 size-160 -translate-x-1/2 -translate-y-1/2 blur-2xl xl:size-300"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
          }}
        />
      </section>
      <hr className="h-px border-0 bg-linear-to-r from-transparent from-10% via-white/50 to-transparent to-90%" />

      {home.agency_services?.enable && (
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="flex flex-col gap-10 lg:gap-16">
              <div className="flex flex-col items-center gap-y-5 text-center">
                <Heading>
                  <RichText>{home.agency_services.title}</RichText>
                </Heading>
                <p className="text-text mx-auto text-lg lg:w-7/12">
                  {home.agency_services.content}
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {home.agency_services.items.map((service) => (
                  <article
                    className="border-border bg-light/60 rounded-2xl border p-6"
                    key={service.title}
                  >
                    <h3 className="text-h5 mb-3">{service.title}</h3>
                    <p className="mb-5">{service.content}</p>
                    <SmartLink href={service.link}>Explore service →</SmartLink>
                  </article>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {home.agency_services.platforms.map((platform) => (
                  <span
                    className="border-border bg-body text-text-dark rounded-full border px-4 py-2 text-sm"
                    key={platform}
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {home.why_choose?.enable && (
        <section className="relative py-16 pt-0 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="flex flex-col gap-10 lg:gap-16">
              <div className="flex flex-col items-center gap-y-5 text-center">
                <Heading>
                  <RichText>{home.why_choose.title}</RichText>
                </Heading>
                <p className="text-text mx-auto text-lg lg:w-7/12">
                  {home.why_choose.content}
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {home.why_choose.items.map((item) => (
                  <article
                    className="border-border bg-light/60 rounded-2xl border p-6"
                    key={item.title}
                  >
                    <h3 className="text-h5 mb-3">{item.title}</h3>
                    <p>{item.content}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="relative py-16 pt-30 xl:py-19 xl:pt-37">
        <div className="mx-auto px-8 xl:max-w-330.5!">
          <div className="flex flex-col gap-10 lg:gap-16">
            <div className="flex flex-col items-center gap-y-5 text-center">
              <Heading>
                <RichText>{home.main_features.title}</RichText>
              </Heading>
              <p className="text-text mx-auto text-lg lg:w-7/12">
                {home.main_features.content}
              </p>
            </div>
            <div className="mb-0 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {home.main_features.items.map((item) => (
                <div
                  className="border-border bg-body flex items-center justify-center gap-x-2 rounded-full border px-4 py-2.5 text-center"
                  key={item}
                >
                  <span className="text-secondary" aria-hidden="true">
                    ✦
                  </span>
                  <span className="text-text-dark font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {home.value_props.enable && (
        <section className="relative overflow-hidden py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="flex flex-col gap-10 lg:gap-16">
              <div className="flex flex-col items-center gap-y-5 text-center">
                <Heading>
                  <RichText>{home.value_props.title}</RichText>
                </Heading>
                <p className="text-text mx-auto text-lg lg:w-7/12">
                  {home.value_props.content}
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {home.value_props.items.map((item) => (
                  <article
                    className="border-border bg-light/70 rounded-2xl border p-6"
                    key={item.title}
                  >
                    <img className="mb-5 size-12" src={item.logo} alt="" />
                    <h3 className="text-h5 mb-4">{item.title}</h3>
                    <ul className="text-text space-y-2">
                      {item.list?.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {home.our_features.enable && (
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="flex flex-col gap-10 lg:gap-16">
              <div className="flex flex-col items-center gap-y-5 text-center">
                <Heading>
                  <RichText>{home.our_features.title}</RichText>
                </Heading>
                <p className="text-text mx-auto text-lg lg:w-7/12">
                  {home.our_features.content}
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {home.our_features.items.map((item) => (
                  <div
                    className="border-border bg-light/60 flex items-center gap-4 rounded-2xl border p-5"
                    key={item.title}
                  >
                    <img className="size-8" src={item.logo} alt="" />
                    <span className="text-text-dark font-semibold">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <BusinessNeeds data={businessNeeds.data} />
      <Comparison data={comparison.data} />
      <CampaignShowcase data={showcase} />

      {home.testimonial_quote.enable && (
        <section className="relative overflow-hidden py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="flex flex-col gap-10 lg:gap-16">
              <div className="flex flex-col items-center gap-y-5 text-center">
                <Heading>
                  <RichText>{home.testimonial_quote.title}</RichText>
                </Heading>
              </div>
              <div className="mb-0">
                <hr className="h-px border-0 bg-linear-to-r from-transparent from-5% via-white/40 to-transparent to-95%" />
                <blockquote className="border-text/20 text-h6 text-text-dark relative mx-auto max-w-220 border-x p-6 text-center xl:p-10 xl:px-15">
                  “{home.testimonial_quote.quote}”
                </blockquote>
                <hr className="h-px border-0 bg-linear-to-r from-transparent from-5% via-white/40 to-transparent to-95%" />
              </div>
            </div>
          </div>
        </section>
      )}

      <TrustedBrands data={brands.data} />
      {home.single_testimonial.enable && (
        <section className="relative py-16 max-lg:overflow-hidden xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="flex flex-col gap-5">
                {home.single_testimonial.stats.map((stat) => (
                  <div
                    className="border-border bg-light/70 rounded-2xl border p-5"
                    key={stat.label}
                  >
                    <span className="text-text-dark font-semibold">
                      {stat.value}
                    </span>{" "}
                    {stat.label}
                  </div>
                ))}
              </div>
              <div className="bg-light rounded-4xl px-7 py-10">
                <blockquote className="text-h5 text-text-dark">
                  “{home.single_testimonial.testimonial.quote}”
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <img
                    className="size-14 rounded-full object-cover"
                    src={home.single_testimonial.testimonial.avatar}
                    alt={home.single_testimonial.testimonial.name}
                  />
                  <p>
                    <strong>{home.single_testimonial.testimonial.name}</strong>
                    <br />
                    {home.single_testimonial.testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <Story data={ourStory.data} />

      {home.source_sections?.meet?.enable && (
        <section className="relative overflow-hidden py-20 sm:py-24 xl:py-30">
          <div className="pointer-events-none absolute top-0 right-0 -z-10 size-96 translate-x-1/3 -translate-y-1/4 rounded-full bg-primary/10 blur-3xl" />
          <div className="container">
            <div className="border-border bg-light/60 overflow-hidden rounded-[2rem] border">
              <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-12">
                <div className="order-2 lg:order-1">
                  <p className="text-primary mb-4 text-xs font-bold tracking-[0.18em] uppercase">
                    {home.source_sections.meet.eyebrow}
                  </p>
                  <h2 className="text-h3 lg:text-h2 text-text-dark leading-tight font-semibold tracking-tight">
                    Digital Marketing and Web Development Company in Mohali
                  </h2>
                  <p className="text-text mt-5 text-base leading-7 sm:text-lg sm:leading-8">
                    {home.source_sections.meet.content}
                  </p>
                  <p className="text-text-light mt-4 text-sm leading-7 sm:text-base">
                    {home.source_sections.meet.supporting_content}
                  </p>
                  <SmartLink className="btn btn-primary mt-6" href="/about">
                    {`More about ${home.source_sections.meet.eyebrow}`}
                  </SmartLink>
                </div>

                <div className="relative order-1 min-w-0 lg:order-2">
                  <div className="border-border bg-body relative overflow-hidden rounded-[1.75rem] border p-2 shadow-[0_24px_70px_-38px_rgba(23,105,245,0.5)] sm:p-3">
                    <img
                      className="aspect-[4/3] w-full rounded-[1.25rem] object-cover"
                      src="/images/about_hero.png"
                      alt="Digital Solution team collaborating around a laptop"
                      loading="lazy"
                    />
                  </div>
                  <div className="border-border bg-body absolute -bottom-4 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-3 rounded-2xl border px-4 py-3 shadow-xl sm:bottom-5 sm:left-0 sm:-translate-x-1/4 sm:px-5 sm:py-4">
                    <span className="bg-primary/10 text-primary grid size-10 shrink-0 place-items-center rounded-full text-lg font-bold">
                      +
                    </span>
                    <span className="min-w-0">
                      <strong className="text-text-dark block text-sm sm:text-base">
                        Creative minds. Real results.
                      </strong>
                      <span className="text-text-light text-xs sm:text-sm">
                        Strategy, design & technology
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-border grid gap-3 border-t p-5 sm:grid-cols-3 sm:p-8 lg:px-12 lg:py-8">
                  {home.source_sections.meet.teams.map((team, index) => (
                    <article
                      className="border-border bg-body flex h-full flex-col rounded-2xl border p-5 transition-colors hover:border-primary/50 sm:p-6"
                      key={team.title}
                    >
                      <div>
                        <span className="text-primary text-xs font-bold tracking-[0.16em]">
                          0{index + 1}
                        </span>
                        <h3 className="text-h5 mt-3 mb-3">{team.title}</h3>
                        <p className="text-text mb-0 text-sm leading-6">
                          {team.content}
                        </p>
                      </div>
                      <SmartLink
                        className="text-primary mt-6 inline-flex items-center gap-2 text-sm font-semibold"
                        href={team.link}
                      >
                        {team.link_label} <span aria-hidden="true">→</span>
                      </SmartLink>
                    </article>
                  ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* {home.integrations.enable && (
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-5xl!">
            <div className="flex flex-col gap-10 lg:gap-16">
              <div className="flex flex-col items-center gap-y-5 text-center">
                <Heading>
                  <RichText>{home.integrations.title}</RichText>
                </Heading>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                {home.integrations.items.map((item) => (
                  <div
                    className="bg-text-light/10 grid size-28 place-items-center rounded-full p-5 backdrop-blur-xl md:size-35"
                    key={item.alt}
                  >
                    <img
                      className="max-h-14 object-contain"
                      src={item.image}
                      alt={item.alt}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )} */}

      {/* {home.lead_generation.enable && (
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-5xl!">
            <div className="flex flex-col gap-10 pb-20 lg:gap-16">
              <div className="flex flex-col items-center gap-y-5 text-center">
                <h2 className="mx-auto mb-2 text-h3 lg:w-10/12 lg:text-h2 [&_strong]:text-primary">
                  <RichText>{home.lead_generation.title}</RichText>
                </h2>
              </div>
              <div className="mb-0 flex flex-col-reverse gap-y-10 lg:flex-row lg:gap-x-20">
                <div className="lg:w-6/12">
                  <h3 className="text-h5-sm mb-7 font-bold">
                    {home.lead_generation.subtitle}
                  </h3>
                  <div
                    className="space-y-4"
                    dangerouslySetInnerHTML={{
                      __html: marked.parse(home.lead_generation.content),
                    }}
                  />
                  <ul className="green-tick-list mt-10 [&>li]:mb-8">
                    {home.lead_generation.list.map((item) => (
                      <li key={item}>
                        <RichText>{item}</RichText>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:w-6/12">
                  <LeadGenerationForm image={home.lead_generation.image} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )} */}

      {home.pricing.enable && (
        <section
          className="relative my-0 rounded-[36px] bg-transparent py-16 lg:rounded-[80px] xl:py-38"
          id="pricing"
        >
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="flex flex-col gap-10 lg:gap-16">
              <div className="flex flex-col items-center gap-y-5 text-center">
                <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:w-10/12">
                  <RichText>{home.pricing.title}</RichText>
                </h2>
                <p>{home.pricing.content}</p>
              </div>
              <div className="mb-0">
                <div>
                  <PricingPlans
                    plans={pricing.data.plans}
                    labels={pricing.data.toggler}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {latestPosts.length > 0 && (
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="flex flex-col items-center gap-y-5 text-center">
              <Heading>Latest insights and updates</Heading>
              <p className="text-text mx-auto text-lg lg:w-7/12">
                Ideas and practical guidance from the Digital Solution team.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {latestPosts.map((post) => (
                <article
                  className="border-border bg-light/60 overflow-hidden rounded-2xl border"
                  key={post.id}
                >
                  <Link href={`/blog/${post.id}`}>
                    <img
                      className="aspect-video w-full object-cover"
                      src={post.data.image ?? "/images/blog/post-1.png"}
                      alt={post.data.title}
                    />
                  </Link>
                  <div className="p-6">
                    <h3 className="text-h5 mb-3">
                      <Link href={`/blog/${post.id}`}>
                        <RichText>{post.data.title}</RichText>
                      </Link>
                    </h3>
                    <p className="mb-5">{post.data.description}</p>
                    <BlogCardMeta
                      className="border-border mb-4 border-t pt-4"
                      author={post.data.author}
                      socialLinks={siteSettings.social.floating}
                    />
                    <Link href={`/blog/${post.id}`}>Read article →</Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                className="border-text text-text-light hover:border-primary hover:bg-primary inline-block cursor-pointer rounded-full border-[1.5px] bg-transparent px-8 py-3 font-normal capitalize transition-all duration-300 select-none hover:text-white hover:shadow-[0_0_15px_var(--color-primary)]"
                href="/blog"
              >
                View all insights
              </Link>
            </div>
          </div>
        </section>
      )}

      <ClientVoices
        data={{
          enable: testimonials.data.enable,
          title: testimonials.data.title,
          rows: [
            testimonials.data.testimonials.slice(
              0,
              Math.ceil(testimonials.data.testimonials.length / 2),
            ),
            testimonials.data.testimonials.slice(
              Math.ceil(testimonials.data.testimonials.length / 2),
            ),
          ],
        }}
      />
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
