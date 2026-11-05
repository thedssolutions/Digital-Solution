import { getContent } from "@/lib/nextContent";
import { CallToAction, PageHeader, RichText } from "@/components/Content";
import {
  BusinessNeeds,
  Comparison,
  FAQ,
  TrustedBrands,
} from "@/components/Sections";

export async function generateMetadata() {
  const { data } = await getContent("features", "-index");
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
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
      <section className="relative py-16 pt-0 xl:py-19 xl:pt-0">
        <div className="mx-auto px-8 xl:max-w-330.5!">
          {data.banner.image && (
            <img
              className="border-border mx-auto max-h-120 rounded-2xl border object-contain"
              src={data.banner.image}
              alt=""
            />
          )}
        </div>
      </section>
      <TrustedBrands data={brands.data} />
      {data.smart_platform?.enable !== false && data.smart_platform?.cards && (
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="flex flex-col items-center gap-y-5 text-center">
              <h2 className="[&_strong]:text-primary text-h3 lg:text-h2 mx-auto mb-2 lg:w-10/12">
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
                    alt=""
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
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            {data.service_features.items.map((feature) => (
              <div
                className="mb-12 grid items-center gap-8 lg:grid-cols-2"
                key={feature.title}
              >
                <div className={feature.reverse ? "lg:order-2" : ""}>
                  <h2 className="[&_strong]:text-primary mb-6">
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
                  alt=""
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
