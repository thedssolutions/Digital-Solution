import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/Content";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { getPageMetadata } from "@/lib/pageMetadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentCollection("about-pages")).map(({ id }) => ({
    slug: id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const { data } = await getContent("about-pages", slug);
    return getPageMetadata(`/about/${slug}`, {
      title: data.title,
      description: data.description,
    });
  } catch (error) {
    if (error?.code === "ENOENT") return {};
    throw error;
  }
}

export default async function AboutDetailPage({ params }) {
  const { slug } = await params;
  let page;
  try {
    page = (await getContent("about-pages", slug)).data;
  } catch (error) {
    if (error?.code === "ENOENT") notFound();
    throw error;
  }

  return (
    <>
      <PageHeader title={page.title} subtitle={page.description} />
      <section className="relative pt-0 pb-16 xl:pb-19">
        <div className="mx-auto w-full px-8 xl:max-w-[1322px]">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-h3 mb-8">What you can expect</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {page.points.map((point, index) => (
                <article
                  className="border-border bg-light rounded-2xl border p-6"
                  key={point}
                >
                  <span className="text-primary mb-4 block text-sm font-bold">
                    0{index + 1}
                  </span>
                  <p className="mb-0 font-medium">{point}</p>
                </article>
              ))}
            </div>
            <p className="mt-8">
              We keep the process collaborative: your knowledge of the business
              informs the work, while our team brings the right marketing,
              design and development skills to move it forward.
            </p>
            <Link
              className="from-primary-light to-primary mt-5 inline-block cursor-pointer rounded-full bg-linear-to-t px-8 py-3 font-normal text-[white] capitalize transition select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
              href="/contact"
            >
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
