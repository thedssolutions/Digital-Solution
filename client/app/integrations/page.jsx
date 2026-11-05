import { getContent } from "@/lib/nextContent";
import { CallToAction, PageHeader } from "@/components/Content";
import { FAQ } from "@/components/Sections";

export async function generateMetadata() {
  const { data } = await getContent("integrations", "-index");
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
}

export default async function IntegrationsPage() {
  const [integrations, faq] = await Promise.all([
    getContent("integrations", "-index"),
    getContent("sections", "faq"),
  ]);
  const { data } = integrations;

  return (
    <>
      <PageHeader
        title={data.page_header.title}
        subtitle={data.page_header.subtitle}
      />
      <section className="relative py-16 pt-0 xl:py-19 xl:pt-0">
        <div className="mx-auto px-8 xl:max-w-330.5!">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.integrations.items.map((integration) => (
              <article
                className="border-border bg-light/60 flex min-h-40 flex-col items-center justify-center gap-4 rounded-2xl border p-6 text-center"
                key={integration.title}
              >
                <span
                  className={`text-4xl ${integration.class ?? "text-primary"}`}
                  aria-hidden="true"
                >
                  ✦
                </span>
                <h2 className="text-h5">{integration.title}</h2>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
