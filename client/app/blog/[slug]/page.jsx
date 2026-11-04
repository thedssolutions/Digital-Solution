import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { Markdown } from "@/components/Content";

export const dynamicParams = false;

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
    value instanceof Date ? value : new Date(value),
  );
}

export async function generateStaticParams() {
  return (await getContentCollection("blog")).map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data } = await getContent("blog", slug);
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
}

export default async function BlogArticle({ params }) {
  const { slug } = await params;
  let post;
  try {
    post = await getContent("blog", slug);
  } catch (error) {
    if (error?.code === "ENOENT") notFound();
    throw error;
  }
  const related = (await getContentCollection("blog"))
    .filter((entry) => entry.id !== slug)
    .slice(0, 3);

  return (
    <>
      <section className="section-ph relative pb-10 lg:pb-14">
        <div className="container">
          <div className="mx-auto max-w-246.25 text-center">
            <h1 className="hasHighlight mb-8 leading-[1.1]">
              <span dangerouslySetInnerHTML={{ __html: post.data.title }} />
            </h1>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                className="max-h-150 w-full object-cover"
                src={post.data.image ?? "/images/blog/featured-cover.png"}
                alt={post.data.title}
              />
            </div>
            <p className="text-text mt-6 text-sm md:text-base">
              {post.data.author} · {formatDate(post.data.date)} ·{" "}
              {post.data.read_time}
            </p>
            <hr className="mt-8 h-px border-0 bg-linear-to-r from-transparent via-white/15 to-transparent" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <article className="mx-auto max-w-190">
            <Markdown>{post.body}</Markdown>
          </article>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="text-h2 mb-12 text-center">Read More Articles</h2>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((entry) => (
                <article
                  className="border-border bg-light/60 rounded-2xl border p-6"
                  key={entry.id}
                >
                  <h3 className="text-h5 mb-3">{entry.data.title}</h3>
                  <p className="mb-5">{entry.data.description}</p>
                  <Link className="link" href={`/blog/${entry.id}`}>
                    Read article →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
