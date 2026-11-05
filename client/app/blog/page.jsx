import Link from "next/link";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, PageHeader, RichText } from "@/components/Content";
import BlogSearch from "./BlogSearch";

function formatDate(value) {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}

export async function generateMetadata() {
  const { data } = await getContent("blog", "-index");
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
}

export default async function BlogPage() {
  const { data: page } = await getContent("blog", "-index");
  const posts = (await getContentCollection("blog")).sort(
    (a, b) => new Date(b.data.date ?? 0) - new Date(a.data.date ?? 0),
  );
  const featuredId = page.page_header?.featured_post;
  const featured = posts.find((post) => post.id === featuredId) ?? posts[0];

  return (
    <>
      <PageHeader title={page.page_header?.title ?? page.title} />
      {featured && (page.featured_post?.enable ?? true) && (
        <section className="relative py-0 pb-16 xl:pb-[4.75rem]">
          <div className="mx-auto w-full max-w-[1320px] px-4">
            <div className="grid gap-4 lg:grid-cols-[1fr_1.03fr]">
              <Link
                className="overflow-hidden rounded-2xl border border-border"
                href={`/blog/${featured.id}`}
              >
                <img
                  className="h-full w-full object-cover"
                  src={featured.data.image ?? "/images/blog/featured-cover.png"}
                  alt={featured.data.title}
                />
              </Link>
              <div className="border-border bg-light/60 flex flex-col justify-center rounded-2xl border p-8">
                <p className="mb-4 text-text-dark dark:text-primary">
                  {featured.data.tag ?? "Popular"}
                </p>
                <h2 className="text-h3 mb-4">
                  <Link href={`/blog/${featured.id}`}>
                    <RichText>{featured.data.title}</RichText>
                  </Link>
                </h2>
                <p className="mb-6">{featured.data.description}</p>
                <p className="text-sm text-text-light">
                  {featured.data.author} · {formatDate(featured.data.date)} ·{" "}
                  {featured.data.read_time}
                </p>
              </div>
            </div>
            <hr className="mt-16 h-px border-0 bg-linear-to-r from-transparent via-border to-transparent" />
          </div>
        </section>
      )}
      {page.latest_posts?.enable !== false && (
        <section className="relative pb-16 pt-10 lg:pt-14 xl:pb-[4.75rem]">
          <div className="mx-auto w-full max-w-[1320px] px-4">
            <h2 className="mb-8 text-center text-h2">
              {page.latest_posts?.title ?? "Latest Content From Us"}
            </h2>
            <BlogSearch posts={posts} featuredPostId={featured?.id} />
          </div>
        </section>
      )}
      <CallToAction />
    </>
  );
}
