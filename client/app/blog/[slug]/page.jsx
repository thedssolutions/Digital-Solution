import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { RichText } from "@/components/Content";
import MarkdownBody from "@/components/MarkdownBody";

export const dynamicParams = false;

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
    value instanceof Date ? value : new Date(value),
  );
}

function getArticleHeadings(body) {
  const usedIds = new Set();
  return [...body.matchAll(/^##\s+(.+)$/gm)].map(([, rawTitle]) => {
    const title = rawTitle.replace(/[*_`~]/g, "").trim();
    const baseId =
      title
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "article-section";
    let id = baseId;
    let suffix = 2;
    while (usedIds.has(id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(id);
    return { id, title };
  });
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
  const headings = getArticleHeadings(post.body);
  let headingIndex = 0;
  const articleHtml = String(marked.parse(post.body)).replace(
    /<h2>/g,
    (openingTag) => {
      const heading = headings[headingIndex];
      headingIndex += 1;
      return heading ? `<h2 id="${heading.id}">` : openingTag;
    },
  );
  const articleTags = [
    ...(post.data.tags ?? []),
    ...(post.data.categories ?? []),
  ].filter((tag, index, tags) => tags.indexOf(tag) === index);

  return (
    <main className="blog-article-page">
      <section className="blog-article-header">
        <div className="container">
          <div className="blog-article-header-inner">
            <div className="blog-article-topline">
              <Link className="blog-back-link" href="/blog">
                <span aria-hidden="true">←</span> Back to blog
              </Link>
              {(post.data.tag ?? post.data.categories?.[0]) && (
                <span className="blog-article-category">
                  {post.data.tag ?? post.data.categories[0]}
                </span>
              )}
              {post.data.read_time && (
                <span className="blog-article-reading-time">
                  <span aria-hidden="true">◷</span> {post.data.read_time}
                </span>
              )}
            </div>
            {articleTags.length > 0 && (
              <div className="blog-article-tags" aria-label="Article topics">
                {articleTags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>
            )}
            <div className="blog-article-heading">
              <h1>
                <RichText>{post.data.title}</RichText>
              </h1>
              {post.data.description && (
                <p className="blog-article-description">
                  {post.data.description}
                </p>
              )}
              <div className="blog-article-meta">
                {post.data.author_image && (
                  <img
                    className="blog-author-avatar"
                    src={post.data.author_image}
                    alt=""
                  />
                )}
                <span className="blog-author-name">{post.data.author}</span>
                {post.data.date && (
                  <>
                    <span className="blog-meta-separator" aria-hidden="true">
                      ·
                    </span>
                    <time dateTime={new Date(post.data.date).toISOString()}>
                      {formatDate(post.data.date)}
                    </time>
                  </>
                )}
                {post.data.read_time && (
                  <>
                    <span className="blog-meta-separator" aria-hidden="true">
                      ·
                    </span>
                    <span>{post.data.read_time}</span>
                  </>
                )}
              </div>
            </div>
            <figure
              className={`blog-featured-image ${post.data.image_fit === "contain" ? "blog-featured-image--contain" : ""}`}
            >
              <img
                src={post.data.image ?? "/images/blog/featured-cover.png"}
                alt={post.data.title}
              />
              {post.data.image_caption && (
                <figcaption>{post.data.image_caption}</figcaption>
              )}
            </figure>
          </div>
        </div>
      </section>
      <section className="blog-article-content-section">
        <div className="container">
          <div
            className={`blog-article-layout ${headings.length > 1 ? "has-toc" : ""}`}
          >
            {headings.length > 1 && (
              <nav className="blog-article-toc" aria-label="In this article">
                <h2>In this article</h2>
                <ol>
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a href={`#${heading.id}`}>{heading.title}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <article className="blog-article-body">
              <MarkdownBody
                html={articleHtml}
                className="blog-article-content"
              />
            </article>
          </div>
          <div className="blog-article-bottom-nav">
            <Link className="blog-back-link" href="/blog">
              <span aria-hidden="true">←</span> Back to all articles
            </Link>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="blog-related-section">
          <div className="container">
            <div className="blog-related-heading">
              <span>KEEP READING</span>
              <h2>Read more articles</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((entry) => (
                <article className="blog-related-card" key={entry.id}>
                  <div className="blog-related-image" aria-hidden="true">
                    <img
                      src={
                        entry.data.image ?? "/images/blog/featured-cover.png"
                      }
                      alt=""
                    />
                  </div>
                  <div className="blog-related-copy">
                    <h3>{entry.data.title}</h3>
                    <p>{entry.data.description}</p>
                    <Link href={`/blog/${entry.id}`}>
                      Read article <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
