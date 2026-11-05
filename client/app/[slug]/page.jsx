import { notFound } from "next/navigation";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { Markdown, PageHeader } from "@/components/Content";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentCollection("pages")).map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data } = await getContent("pages", slug);
  return {
    title: data.meta_title || data.title,
    description: data.description,
    robots: data.draft ? { index: false, follow: false } : undefined,
  };
}

export default async function ContentPage({ params }) {
  const { slug } = await params;
  let page;
  try {
    page = await getContent("pages", slug);
  } catch (error) {
    if (error?.code === "ENOENT") notFound();
    throw error;
  }

  return (
    <>
      <PageHeader title={page.data.title} subtitle={page.data.description} />
      <section className="relative py-16 pt-0 xl:py-19 xl:pt-0">
        <div className="mx-auto w-full max-w-[1322px] px-4 sm:px-8">
          <div className="flex justify-center">
            <div className="w-full lg:w-10/12">
              <Markdown>{page.body}</Markdown>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
