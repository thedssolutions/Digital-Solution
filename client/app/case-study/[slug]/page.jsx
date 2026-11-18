import { notFound } from "next/navigation";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, Markdown, RichText } from "@/components/Content";
import { getPageMetadata } from "@/lib/pageMetadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentCollection("case-study")).map(({ id }) => ({
    slug: id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data } = await getContent("case-study", slug);
  return getPageMetadata(`/case-study/${slug}`, {
    title: data.meta_title ?? data.title,
    description: data.description,
  });
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  let study;
  try {
    study = await getContent("case-study", slug);
  } catch (error) {
    if (error?.code === "ENOENT") notFound();
    throw error;
  }
  const data = study.data;

  return (
    <>
      <section className="section-ph">
        <div className="container text-center">
          <p className="text-primary mb-4">{data.badge}</p>
          <h1 className="hasHighlight mx-auto mb-6 max-w-4xl">
            <RichText>{data.title}</RichText>
          </h1>
          {data.description && (
            <p className="mx-auto max-w-3xl">{data.description}</p>
          )}
          {data.image && (
            <img
              className="mx-auto mt-10 max-h-140 w-full rounded-2xl object-cover"
              src={data.image}
              alt={data.company ?? data.title}
            />
          )}
          <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
            {data.stats?.map((stat) => (
              <div
                className="border-border bg-light/60 rounded-2xl border p-5"
                key={stat.label}
              >
                <p className="text-h4 text-primary font-bold">{stat.value}</p>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section pt-0">
        <div className="container mx-auto max-w-4xl space-y-12">
          {data.overview && (
            <article className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-h3 mb-5">{data.overview.title}</h2>
                <Markdown>{data.overview.content}</Markdown>
              </div>
              <img
                className="w-full rounded-2xl object-cover"
                src={data.overview.image}
                alt={`${data.overview.title} overview image`}
              />
            </article>
          )}
          {data.challenges && (
            <article>
              <h2 className="text-h3 mb-5">{data.challenges.title}</h2>
              <Markdown>{data.challenges.content}</Markdown>
              {data.challenges.quote && (
                <blockquote className="border-primary text-h5 mt-6 border-l-2 pl-6">
                  “{data.challenges.quote}”
                </blockquote>
              )}
            </article>
          )}
          {data.solution && (
            <article className="grid items-center gap-8 md:grid-cols-2">
              <img
                className="w-full rounded-2xl object-cover md:order-1"
                src={data.solution.image}
                alt={`${data.solution.title} solution image`}
              />
              <div>
                <h2 className="text-h3 mb-5">{data.solution.title}</h2>
                <p>{data.solution.content}</p>
                <ul className="mt-5 list-disc space-y-2 pl-6">
                  {data.solution.items?.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          )}
          {data.results && (
            <article>
              <h2 className="text-h3 mb-5">{data.results.title}</h2>
              <Markdown>{data.results.content}</Markdown>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {data.results.metrics?.map((metric) => (
                  <div
                    className="border-border rounded-xl border p-5 text-center"
                    key={metric.label}
                  >
                    <p className="text-h4 text-primary font-bold">
                      {metric.value}
                    </p>
                    <p>{metric.label}</p>
                  </div>
                ))}
              </div>
            </article>
          )}
        </div>
      </section>
      <CallToAction />
    </>
  );
}
