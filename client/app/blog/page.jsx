import Link from "next/link";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, PageHeader, RichText } from "@/components/Content";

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
  const latest = posts.filter((post) => post.id !== featured?.id);

  return (
    <>
      <PageHeader title={page.page_header?.title ?? page.title} />
      {featured && (page.featured_post?.enable ?? true) && (
        <section className="section pt-0">
          <div className="container">
            <div className="grid gap-4 lg:grid-cols-[1fr_1.03fr]">
              <Link
                className="overflow-hidden rounded-2xl border border-white/10"
                href={`/blog/${featured.id}`}
              >
                <img
                  className="h-full w-full object-cover"
                  src={featured.data.image ?? "/images/blog/featured-cover.png"}
                  alt={featured.data.title}
                />
              </Link>
              <div className="border-border bg-light/60 flex flex-col justify-center rounded-2xl border p-8">
                <p className="text-primary mb-4">
                  {featured.data.tag ?? "Popular"}
                </p>
                <h2 className="text-h3 mb-4">
                  <Link href={`/blog/${featured.id}`}>
                    <RichText>{featured.data.title}</RichText>
                  </Link>
                </h2>
                <p className="mb-6">{featured.data.description}</p>
                <p className="text-text-light text-sm">
                  {featured.data.author} · {formatDate(featured.data.date)} ·{" "}
                  {featured.data.read_time}
                </p>
              </div>
            </div>
            <hr className="mt-16 h-px border-0 bg-linear-to-r from-transparent via-white/15 to-transparent" />
          </div>
        </section>
      )}
      {page.latest_posts?.enable !== false && (
        <section className="section pt-10 lg:pt-14">
          <div className="container">
            <h2 className="text-h2 mb-12 text-center">
              {page.latest_posts?.title ?? "Latest Content From Us"}
            </h2>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {latest.map((post) => (
                <article
                  className="border-border bg-light/60 overflow-hidden rounded-2xl border"
                  key={post.id}
                >
                  <Link href={`/blog/${post.id}`}>
                    <img
                      className="aspect-video w-full object-cover"
                      src={post.data.image ?? "/images/blog/post-1.png"}
                      alt={post.data.title}
                    />
                  </Link>
                  <div className="p-6">
                    <p className="text-text-light mb-3 text-sm">
                      {formatDate(post.data.date)} · {post.data.read_time}
                    </p>
                    <h3 className="text-h5 mb-3">
                      <Link href={`/blog/${post.id}`}>
                        <RichText>{post.data.title}</RichText>
                      </Link>
                    </h3>
                    <p className="mb-5">{post.data.description}</p>
                    <Link className="link" href={`/blog/${post.id}`}>
                      Read article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      <CallToAction />
    </>
  );
}
