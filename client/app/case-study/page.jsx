import Link from "next/link";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, PageHeader, RichText } from "@/components/Content";
import { Testimonials } from "@/components/Sections";

export async function generateMetadata() {
  const { data } = await getContent("case-study", "-index");
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
}

export default async function CaseStudiesPage() {
  const [index, entries, testimonials] = await Promise.all([
    getContent("case-study", "-index"),
    getContentCollection("case-study"),
    getContent("sections", "testimonial"),
  ]);
  const { data } = index;
  const studies = entries.sort(
    (a, b) => new Date(b.data.date ?? 0) - new Date(a.data.date ?? 0),
  );

  return (
    <>
      <PageHeader
        title={data.page_header.title}
        subtitle={data.page_header.content}
      />
      <section className="relative py-16 pt-0 xl:py-19 xl:pt-0">
        <div className="mx-auto grid gap-6 px-8 md:grid-cols-2 xl:max-w-330.5!">
          {studies.map((study) => (
            <article
              className="border-border bg-light/60 overflow-hidden rounded-2xl border"
              key={study.id}
            >
              <Link href={`/case-study/${study.id}`}>
                <img
                  className="aspect-video w-full object-cover"
                  src={study.data.thumbnail ?? study.data.image}
                  alt={study.data.title}
                />
              </Link>
              <div className="p-7">
                <p className="text-primary mb-3">{study.data.badge}</p>
                <h2 className="text-h4 mb-4">
                  <Link href={`/case-study/${study.id}`}>
                    <RichText>{study.data.title}</RichText>
                  </Link>
                </h2>
                <p className="mb-5">{study.data.description}</p>
                <div className="mb-5 flex flex-wrap gap-6">
                  {study.data.stats?.map((stat) => (
                    <p key={stat.label}>
                      <strong>{stat.value}</strong> {stat.label}
                    </p>
                  ))}
                </div>
                <Link
                  className="text-primary hover:underline"
                  href={`/case-study/${study.id}`}
                >
                  Read case study →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Testimonials data={testimonials.data} />
      <CallToAction />
    </>
  );
}
