import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, Markdown } from "@/components/Content";
import { FAQ } from "@/components/Sections";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentCollection("careers")).map(({ id }) => ({
    slug: id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data } = await getContent("careers", slug);
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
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
      <section className="relative py-30 lg:pt-40 lg:pb-37 xl:pt-50">
        <div className="mx-auto w-full px-8 xl:max-w-[1322px]">
          <div className="mx-auto max-w-4xl text-center">
            {job.data.banner_image && (
              <img
                className="mb-8 max-h-80 w-full rounded-2xl object-cover"
                src={job.data.banner_image}
                alt=""
              />
            )}
            <h1 className="[&_strong]:text-primary mb-5">{job.data.title}</h1>
            <p>{job.data.description}</p>
          </div>
        </div>
      </section>
      <section className="relative pt-0 pb-16 xl:pb-19">
        <div className="mx-auto grid w-full gap-10 px-8 lg:grid-cols-[minmax(0,1fr)_20rem] xl:max-w-[1322px]">
          <Markdown className="prose-headings:text-text-dark">
            {job.body}
          </Markdown>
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
              className="from-primary-light to-primary mt-7 inline-block w-full cursor-pointer rounded-full bg-linear-to-t px-8 py-3 text-center font-normal text-[white] capitalize transition select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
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
