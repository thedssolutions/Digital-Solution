import Link from "next/link";
import { marked } from "marked";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, RichText, SmartLink } from "@/components/Content";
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

export const metadata = {
  title: "Digital Marketing, Websites & SEO",
  description:
    "DS Solution helps ambitious businesses grow with digital marketing, website development, branding, SEO and performance campaigns.",
};

function Heading({ children }) {
  return <h2 className="title hasHighlight">{children}</h2>;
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
  ] = await Promise.all([
    getContent("sections", "business-needs"),
    getContent("sections", "comparison-row"),
    getContent("sections", "our-story"),
    getContent("sections", "testimonial"),
    getContent("sections", "brands"),
    getContent("sections", "faq"),
    getContent("pricing", "-index"),
    getContentCollection("blog"),
  ]);
  const home = data;
  const latestPosts = posts
    .sort((a, b) => new Date(b.data.date ?? 0) - new Date(a.data.date ?? 0))
    .slice(0, 3);

  const showcaseData = {
    enable: true,
    title: "Live Campaign Showcase",
    items: [
      {
        id: 1,
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20jewellery%20marketing%20campaign%20poster%20elegant%20design&image_size=landscape_16_9",
        industry: "Jewellery",
        title: "Sparkling Sales Surge",
        description: "Increased online enquiries by 150% for a premium jewellery brand.",
      },
      {
        id: 2,
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=real%20estate%20luxury%20villa%20marketing%20campaign%20digital%20ads&image_size=landscape_16_9",
        industry: "Real Estate",
        title: "Dream Homes Delivered",
        description: "Generated 500+ high-quality leads for a luxury villa project.",
      },
      {
        id: 3,
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=healthcare%20clinic%20digital%20marketing%20social%20media%20growth&image_size=landscape_16_9",
        industry: "Healthcare",
        title: "Patient Care Growth",
        description: "Boosted appointment bookings by 80% through targeted social ads.",
      },
      {
        id: 4,
        image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=ecommerce%20fashion%20brand%20marketing%20campaign%20sale%20banner&image_size=landscape_16_9",
        industry: "E-commerce",
        title: "Fashion Forward ROI",
        description: "Achieved 5x ROAS for an emerging direct-to-consumer fashion label.",
      },
    ],
  };

  return (
    <>
      <section className="section-ph relative overflow-hidden">
        <div className="relative container">
          <div className="absolute top-0 left-0 w-full">
            <div className="h-100 w-full -translate-y-10 overflow-hidden">
              <canvas className="heroSporeCanvas w-full" />
            </div>
          </div>
          <div className="row justify-center">
            <div className="relative mb-20 text-center">
              <h1 className="hasHighlight mx-auto mb-8 lg:col-9">
                <RichText>{home.banner.title}</RichText>
              </h1>
              <p className="mx-auto mb-10 lg:col-6">{home.banner.content}</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <SmartLink
                  className="btn btn-primary"
                  href={home.banner.button_primary.link}
                >
                  {home.banner.button_primary.label}
                </SmartLink>
                <SmartLink
                  className="btn btn-outline"
                  href={home.banner.button_secondary.link}
                >
                  {home.banner.button_secondary.label}
                </SmartLink>
              </div>
            </div>
            <div className="col-12">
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
        <section className="section">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <Heading>
                  <RichText>{home.agency_services.title}</RichText>
                </Heading>
                <p className="subtitle">{home.agency_services.content}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {home.agency_services.items.map((service) => (
                  <article
                    className="border-border bg-light/60 rounded-2xl border p-6"
                    key={service.title}
                  >
                    <h3 className="text-h5 mb-3">{service.title}</h3>
                    <p className="mb-5">{service.content}</p>
                    <SmartLink className="link" href={service.link}>
                      Explore service →
                    </SmartLink>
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
        <section className="section pt-0">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <Heading>
                  <RichText>{home.why_choose.title}</RichText>
                </Heading>
                <p className="subtitle">{home.why_choose.content}</p>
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

      <section className="section pt-30 xl:pt-37">
        <div className="container">
          <div className="section-container">
            <div className="section-intro centralize">
              <Heading>
                <RichText>{home.main_features.title}</RichText>
              </Heading>
              <p className="subtitle">{home.main_features.content}</p>
            </div>
            <div className="section-content grid gap-3 md:grid-cols-2 lg:grid-cols-3">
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
        <section className="section relative overflow-hidden">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <Heading>
                  <RichText>{home.value_props.title}</RichText>
                </Heading>
                <p className="subtitle">{home.value_props.content}</p>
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
        <section className="section">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <Heading>
                  <RichText>{home.our_features.title}</RichText>
                </Heading>
                <p className="subtitle">{home.our_features.content}</p>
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
      <CampaignShowcase data={showcaseData} />

      {home.testimonial_quote.enable && (
        <section className="section overflow-hidden">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <Heading>
                  <RichText>{home.testimonial_quote.title}</RichText>
                </Heading>
              </div>
              <div className="section-content">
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
        <section className="section relative max-lg:overflow-hidden">
          <div className="container">
            <div className="section-container grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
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

      {/* {home.integrations.enable && (
        <section className="section">
          <div className="container-sm">
            <div className="section-container">
              <div className="section-intro centralize">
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
        <section className="section">
          <div className="container-sm">
            <div className="section-container pb-20">
              <div className="section-intro centralize">
                <h2 className="title hasHighlight">
                  <RichText>{home.lead_generation.title}</RichText>
                </h2>
              </div>
              <div className="section-content flex flex-col-reverse gap-y-10 lg:flex-row lg:gap-x-20">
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
        <section className="section-box my-0 bg-transparent" id="pricing">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <h2 className="title hasHighlight">
                  <RichText>{home.pricing.title}</RichText>
                </h2>
                <p>{home.pricing.content}</p>
              </div>
              <div className="section-content">
                <div className="pricing-container">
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
        <section className="section">
          <div className="container">
            <div className="section-intro centralize">
              <Heading>Latest insights and updates</Heading>
              <p className="subtitle">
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
                    <Link className="link" href={`/blog/${post.id}`}>
                      Read article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link className="btn btn-outline" href="/blog">
                View all insights
              </Link>
            </div>
          </div>
        </section>
      )}

      <ClientVoices data={testimonials.data} />
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
