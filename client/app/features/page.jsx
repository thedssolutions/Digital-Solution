import { getContent } from "@/lib/nextContent";
import { CallToAction, PageHeader, RichText } from "@/components/Content";
import {
  BusinessNeeds,
  Comparison,
  FAQ,
  TrustedBrands,
} from "@/components/Sections";
import { getPageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const { data } = await getContent("features", "-index");
  return getPageMetadata("/features", {
    title: data.meta_title ?? data.title,
    description: data.description,
  });
}

export default async function FeaturesPage() {
  const [features, faq, brands, businessNeeds, comparison] = await Promise.all([
    getContent("features", "-index"),
    getContent("sections", "faq"),
    getContent("sections", "brands"),
    getContent("sections", "business-needs"),
    getContent("sections", "comparison-row"),
  ]);
  const { data } = features;

  return (
    <>
      <PageHeader title={data.banner.title} subtitle={data.banner.content} />
      <section className="section pt-0">
        <div className="container">
          {data.banner.image && (
            <img
              className="border-border mx-auto max-h-120 rounded-2xl border object-contain"
              src={data.banner.image}
              alt={data.banner.title ?? "Feature showcase"}
            />
          )}
        </div>
      </section>
      <TrustedBrands data={brands.data} />
      {data.smart_platform?.enable !== false && data.smart_platform?.cards && (
        <section className="section">
          <div className="container">
            <div className="section-intro centralize">
              <h2 className="title hasHighlight">
                <RichText>{data.smart_platform.title}</RichText>
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {data.smart_platform.cards.map((card) => (
                <article
                  className="border-border bg-light/60 rounded-2xl border p-7"
                  key={card.title}
                >
                  <img
                    className="mb-5 h-32 w-full object-contain"
                    src={card.image}
                    alt={`${card.title} preview`}
                  />
                  <h3 className="text-h5 mb-3">{card.title}</h3>
                  <p>{card.subtitle}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {data.service_features?.enable && (
        <section className="section">
          <div className="container">
            {data.service_features.items.map((feature) => (
              <div
                className="mb-12 grid items-center gap-8 lg:grid-cols-2"
                key={feature.title}
              >
                <div className={feature.reverse ? "lg:order-2" : ""}>
                  <h2 className="hasHighlight mb-6">
                    <RichText>{feature.title}</RichText>
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {feature.items.map((item) => (
                      <article
                        className="border-border bg-light/60 rounded-xl border p-5"
                        key={item.title}
                      >
                        <h3 className="text-h5 mb-2">{item.title}</h3>
                        <p>{item.content}</p>
                      </article>
                    ))}
                  </div>
                </div>
                <img
                  className="mx-auto max-h-100 w-full object-contain"
                  src={feature.image}
                  alt={`${feature.title} illustration`}
                />
              </div>
            ))}
          </div>
        </section>
      )}
      <BusinessNeeds data={businessNeeds.data} />
      <Comparison data={comparison.data} />
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
