import Link from "next/link";
import { marked } from "marked";
import { getContent } from "@/lib/nextContent";
import MarkdownBody from "@/components/MarkdownBody";

export function RichText({ children, className }) {
  const html = marked.parseInline(children ?? "");
  return (
    <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
  );
}

export function SmartLink({ href, className, children }) {
  if (typeof href === "string" && href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export function Markdown({ children, className = "" }) {
  const html = marked.parse(children ?? "");
  return <MarkdownBody html={html} className={className} />;
}

export function PageHeader({ title, subtitle }) {
  return (
    <section className="relative mb-0 overflow-hidden py-30 lg:pt-40 lg:pb-37 xl:pt-50">
      <div className="relative mx-auto w-full max-w-[1322px] px-4 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="[&_strong]:text-primary mb-6">
            <RichText>{title}</RichText>
          </h1>
          {subtitle && <p className="text-text-light mx-auto">{subtitle}</p>}
        </div>
        <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
          <canvas className="heroSporeCanvas w-full opacity-70" />
        </div>
      </div>
      <div className="absolute top-0 left-1/2 -z-20 size-160 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,var(--color-primary)_0%,color-mix(in_srgb,var(--color-primary)_78%,transparent)_20%,transparent_70%)] blur-2xl xl:size-300" />
    </section>
  );
}

export async function CallToAction() {
  const { data } = await getContent("sections", "call-to-action");
  if (!data.enable) return null;

  return (
    <section className="relative py-16 xl:py-19">
      <div className="bg-light relative isolate mx-auto w-full max-w-[1322px] overflow-hidden rounded-4xl px-6 py-16 sm:px-10 lg:py-20">
        <div className="relative z-10 flex flex-col gap-10 lg:gap-16">
          <div className="flex flex-col items-center gap-y-5 text-center">
            {data.badge && (
              <p className="border-primary/25 bg-primary/10 text-primary mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
                {data.badge}
              </p>
            )}
            <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-7">
              <RichText>{data.title}</RichText>
            </h2>
            <p className="text-h6-sm text-text mx-auto text-lg lg:col-6">
              {data.description}
            </p>
            {data.button?.enable && data.button.link && (
              <SmartLink
                href={data.button.link}
                className="from-primary-light to-primary mt-9 inline-flex cursor-pointer items-center justify-center rounded-full bg-gradient-to-b px-8 py-3 font-medium text-[#fff] capitalize transition hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
              >
                {data.button.label}
              </SmartLink>
            )}
          </div>
        </div>
        <div className="absolute right-0 bottom-0 -z-10 size-120 translate-x-2/5 translate-y-1/2 bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_60%,white)_0%,var(--color-primary)_10%,transparent_60%)] blur-2xl xl:size-280" />
        <div className="absolute top-1/2 -z-10 h-1/2 w-full -translate-y-1/2 overflow-hidden">
          <canvas className="heroSporeCanvas w-full" />
        </div>
      </div>
    </section>
  );
}
