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
    <main className="min-h-[70vh] bg-body pb-[72px] text-text">
      <section className="pt-[91px] min-[521px]:pt-[105px] md:pt-[116px]">
        <div className="mx-auto w-full max-w-[1320px] px-4">
          <div className="mx-auto max-w-[1040px]">
            <div className="flex flex-wrap items-center gap-x-[14px] gap-y-[10px]">
              <Link
                className="inline-flex min-h-10 items-center gap-[9px] rounded-full border border-border bg-light px-[15px] text-[0.88rem] font-bold text-text-dark shadow-[0_4px_14px_color-mix(in_srgb,var(--ds-strong)_6%,transparent)] transition duration-150 hover:-translate-x-0.5 hover:border-primary hover:text-text-dark dark:hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary"
                href="/blog"
              >
                <span aria-hidden="true">←</span> Back to blog
              </Link>
              {(post.data.tag ?? post.data.categories?.[0]) && (
                <span className="text-[0.82rem] font-bold text-text-dark sm:text-[0.9rem] dark:text-primary">
                  {post.data.tag ?? post.data.categories[0]}
                </span>
              )}
              {post.data.read_time && (
                <span className="ml-auto text-[0.86rem] font-semibold text-text-light max-[520px]:ml-0 max-[520px]:w-full">
                  <span aria-hidden="true">◷</span> {post.data.read_time}
                </span>
              )}
            </div>
            {articleTags.length > 0 && (
              <div
                className="mt-[13px] flex flex-wrap gap-1.5 sm:mt-[18px] sm:gap-2"
                aria-label="Article topics"
                role="list"
              >
                {articleTags.map((tag) => (
                  <span
                    className="rounded-full border border-border bg-light px-[9px] py-[5px] text-[0.74rem] font-semibold text-text-light sm:px-[11px] sm:py-1.5 sm:text-[0.78rem]"
                    key={tag}
                    role="listitem"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
            <div className="my-[19px] text-left sm:my-[22px] md:mb-[27px]">
              <h1 className="max-w-[24ch] text-[clamp(2rem,9vw,2.8rem)] leading-[1.06] font-extrabold tracking-[-0.045em] text-text-dark md:text-[clamp(2.35rem,5vw,4.25rem)]">
                <RichText>{post.data.title}</RichText>
              </h1>
              {post.data.description && (
                <p className="mt-[18px] max-w-[780px] text-[0.98rem] leading-[1.7] text-text-light sm:text-[clamp(1.05rem,1.6vw,1.2rem)]">
                  {post.data.description}
                </p>
              )}
              <div className="mt-[22px] flex flex-wrap items-center justify-start gap-x-[11px] gap-y-2 text-[0.8rem] text-text-light sm:text-[0.88rem]">
                {post.data.author_image && (
                  <img
                    className="size-[34px] rounded-full border-2 border-light object-cover shadow-[0_0_0_1px_var(--ds-border)]"
                    src={post.data.author_image}
                    alt=""
                  />
                )}
                <span className="font-bold text-text-dark">
                  {post.data.author}
                </span>
                {post.data.date && (
                  <>
                    <span className="text-primary" aria-hidden="true">
                      ·
                    </span>
                    <time dateTime={new Date(post.data.date).toISOString()}>
                      {formatDate(post.data.date)}
                    </time>
                  </>
                )}
                {post.data.read_time && (
                  <>
                    <span className="text-primary" aria-hidden="true">
                      ·
                    </span>
                    <span>{post.data.read_time}</span>
                  </>
                )}
              </div>
            </div>
            <figure
              className={`overflow-hidden rounded-[18px] border border-border bg-light shadow-[0_22px_55px_color-mix(in_srgb,var(--ds-strong)_12%,transparent)] min-[521px]:rounded-2xl md:aspect-[16/8] ${post.data.image_fit === "contain" ? "flex aspect-auto min-h-0 flex-col items-center justify-center bg-light p-3 sm:p-4 md:aspect-auto md:min-h-[250px] md:p-[clamp(14px,2.8vw,30px)]" : "aspect-[4/3] min-[521px]:aspect-[16/10]"}`}
            >
              <img
                className={
                  post.data.image_fit === "contain"
                    ? "h-auto max-h-[70vh] w-full rounded-xl border border-border bg-white object-contain shadow-[0_12px_30px_color-mix(in_srgb,var(--ds-strong)_10%,transparent)] md:max-h-[min(58vw,560px)]"
                    : "h-full w-full object-cover object-center"
                }
                src={post.data.image ?? "/images/blog/featured-cover.png"}
                alt={post.data.title}
              />
              {post.data.image_caption && (
                <figcaption className="mt-[13px] max-w-[760px] px-3 text-center text-[0.9rem] leading-[1.55] text-text-light">
                  {post.data.image_caption}
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </section>
      <section className="pt-7 md:pt-11">
        <div className="mx-auto w-full max-w-[1320px] px-4">
          <div
            className={`mx-auto grid max-w-[820px] items-start gap-[clamp(22px,4vw,48px)] ${headings.length > 1 ? "min-[901px]:max-w-[1118px] min-[901px]:grid-cols-[minmax(190px,250px)_minmax(0,820px)]" : ""}`}
          >
            {headings.length > 1 && (
              <nav
                className="rounded-[18px] border border-border bg-light p-4 shadow-[0_8px_26px_color-mix(in_srgb,var(--ds-strong)_5%,transparent)] min-[901px]:sticky min-[901px]:top-[105px] min-[901px]:p-5"
                aria-label="In this article"
              >
                <h2 className="mb-[13px] text-base font-bold text-text-dark">
                  In this article
                </h2>
                <ol className="m-0 grid list-none gap-[10px] p-0">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        className="text-[0.84rem] leading-[1.5] text-text-light no-underline transition-colors hover:text-text-dark dark:hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary"
                        href={`#${heading.id}`}
                      >
                        {heading.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <article className="w-full rounded-[18px] border border-border bg-light p-[22px_18px] shadow-[0_16px_42px_color-mix(in_srgb,var(--ds-strong)_6%,transparent)] sm:rounded-[22px] sm:p-[clamp(24px,5vw,56px)]">
              <MarkdownBody
                html={articleHtml}
                className="prose max-w-none text-[0.98rem] leading-[1.8] text-text [--tw-prose-body:var(--ds-text)] [--tw-prose-headings:var(--ds-strong)] [--tw-prose-lead:var(--ds-muted)] [--tw-prose-links:var(--ds-strong)] [--tw-prose-bold:var(--ds-strong)] [--tw-prose-counters:var(--ds-primary)] [--tw-prose-bullets:var(--ds-primary)] [--tw-prose-hr:var(--ds-border)] [--tw-prose-quotes:var(--ds-strong)] [--tw-prose-quote-borders:var(--ds-primary)] [--tw-prose-captions:var(--ds-muted)] [--tw-prose-code:var(--ds-strong)] [--tw-prose-pre-code:var(--ds-text)] [--tw-prose-pre-bg:var(--ds-bg)] [--tw-prose-th-borders:var(--ds-border)] [--tw-prose-td-borders:var(--ds-border)] prose-headings:leading-[1.25] prose-headings:font-bold prose-headings:tracking-[-0.025em] prose-headings:text-text-dark prose-h1:mt-0 prose-h1:text-[clamp(1.9rem,3.2vw,2.5rem)] prose-h2:mt-[2em] prose-h2:text-[clamp(1.55rem,2.5vw,2rem)] prose-h3:mt-[1.7em] prose-h3:text-[clamp(1.25rem,2vw,1.5rem)] prose-p:my-[1.1em] prose-p:text-[0.98rem] prose-p:leading-[1.8] prose-p:text-text prose-li:text-text prose-li:text-[0.98rem] prose-li:leading-[1.8] prose-a:text-text-dark prose-a:underline prose-a:underline-offset-[3px] dark:prose-a:text-primary prose-strong:text-text-dark prose-blockquote:border-primary prose-blockquote:bg-primary/5 prose-blockquote:font-normal prose-blockquote:text-text-dark prose-code:rounded-[5px] prose-code:bg-primary/10 prose-code:px-[0.35em] prose-code:py-[0.15em] prose-code:text-text-dark prose-pre:overflow-x-auto prose-pre:border prose-pre:border-border prose-pre:bg-body prose-pre:text-text prose-img:h-auto prose-img:w-full prose-img:rounded-2xl prose-img:border prose-img:border-border prose-table:block prose-table:max-w-full prose-table:overflow-x-auto prose-table:border-collapse prose-th:bg-primary/10 prose-th:text-text-dark prose-td:text-text [&>p:first-of-type]:mt-0 [&>p:first-of-type]:border-l-[3px] [&>p:first-of-type]:border-primary [&>p:first-of-type]:py-[3px] [&>p:first-of-type]:pl-[14px] [&>p:first-of-type]:text-[1.04rem] [&>p:first-of-type]:leading-[1.75] [&>p:first-of-type]:text-text-dark [&_h2\[id\]]:scroll-mt-[110px] [&_h3\[id\]]:scroll-mt-[110px] sm:text-[1.06rem] sm:leading-[1.85] sm:prose-p:text-[1.04rem] sm:prose-p:leading-[1.85] sm:prose-li:text-[1.04rem] sm:prose-li:leading-[1.85] sm:[&>p:first-of-type]:pl-5 sm:[&>p:first-of-type]:text-[1.12rem]"
              />
            </article>
          </div>
          <div className="mx-auto mt-[23px] max-w-[820px]">
            <Link
              className="inline-flex min-h-10 items-center gap-[9px] rounded-full border border-border bg-light px-[15px] text-[0.88rem] font-bold text-text-dark shadow-[0_4px_14px_color-mix(in_srgb,var(--ds-strong)_6%,transparent)] transition duration-150 hover:-translate-x-0.5 hover:border-primary hover:text-text-dark dark:hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary"
              href="/blog"
            >
              <span aria-hidden="true">←</span> Back to all articles
            </Link>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="pt-[50px] pb-[10px] md:pt-[70px]">
          <div className="mx-auto w-full max-w-[1320px] px-4">
            <div className="mb-[25px] text-center">
              <span className="text-xs font-extrabold tracking-[0.12em] text-text-dark dark:text-primary">
                KEEP READING
              </span>
              <h2 className="mt-[7px] text-[clamp(1.8rem,3vw,2.5rem)] font-bold text-text-dark">
                Read more articles
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((entry) => (
                <article
                  className="overflow-hidden rounded-[18px] border border-border bg-light shadow-[0_8px_24px_color-mix(in_srgb,var(--ds-strong)_5%,transparent)] transition duration-200 hover:-translate-y-[3px] hover:border-primary/50 hover:shadow-[0_14px_30px_color-mix(in_srgb,var(--ds-primary)_10%,transparent)]"
                  key={entry.id}
                >
                  <div
                    className="aspect-video overflow-hidden bg-body"
                    aria-hidden="true"
                  >
                    <img
                      className="h-full w-full object-cover transition-transform duration-200 hover:scale-[1.03]"
                      src={
                        entry.data.image ?? "/images/blog/featured-cover.png"
                      }
                      alt=""
                    />
                  </div>
                  <div className="p-[17px] sm:p-[21px]">
                    <h3 className="mb-[9px] text-[1.15rem] leading-[1.35] font-bold text-text-dark">
                      {entry.data.title}
                    </h3>
                    <p className="mb-[15px] text-[0.94rem] leading-[1.65] text-text-light">
                      {entry.data.description}
                    </p>
                    <Link
                      className="inline-flex items-center gap-2 text-[0.9rem] font-bold text-text-dark hover:text-text-dark dark:text-primary dark:hover:text-primary-light focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary"
                      href={`/blog/${entry.id}`}
                    >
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
