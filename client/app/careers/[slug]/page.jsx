import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, Markdown } from "@/components/Content";
import { FAQ } from "@/components/Sections";
import { getPageMetadata } from "@/lib/pageMetadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentCollection("careers")).map(({ id }) => ({
    slug: id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data } = await getContent("careers", slug);
  return getPageMetadata(`/careers/${slug}`, {
    title: data.meta_title ?? data.title,
    description: data.description,
  });
}

export default async function CareerOpening({ params }) {
  const { slug } = await params;
  let job;
  try {
    job = await getContent("careers", slug);
  } catch (error) {
    if (error?.code === "ENOENT") notFound();
    throw error;
  }
  const faq = await getContent("sections", "faq");

  return (
    <>
      <section className="section-ph">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            {job.data.banner_image && (
              <img
                className="mb-8 max-h-80 w-full rounded-2xl object-cover"
                src={job.data.banner_image}
                alt={`${job.data.title} banner`}
              />
            )}
            <h1 className="hasHighlight mb-5">{job.data.title}</h1>
            <p>{job.data.description}</p>
          </div>
        </div>
      </section>
      <section className="section pt-0">
        <div className="container grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <Markdown>{job.body}</Markdown>
          <aside className="border-border bg-light/60 h-fit rounded-2xl border p-6">
            <h2 className="text-h5 mb-5">Role details</h2>
            <dl className="space-y-4">
              {job.data.job_info?.map((item) => (
                <div key={item.label}>
                  <dt className="text-text-light text-sm">{item.label}</dt>
                  <dd className="text-text-dark font-semibold">{item.value}</dd>
                </div>
              ))}
            </dl>
            <Link
              className="btn btn-primary mt-7 w-full text-center"
              href="/contact"
            >
              Apply now
            </Link>
          </aside>
        </div>
      </section>
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
