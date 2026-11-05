import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-30 text-center lg:pt-40 lg:pb-37 xl:pt-50">
      <div className="relative mx-auto px-8 xl:max-w-330.5!">
        <div className="flex justify-center">
          <div className="w-full sm:w-10/12 md:w-8/12 lg:w-6/12">
            <span className="text-primary block text-[8rem] font-bold">
              404
            </span>
            <h1 className="text-h2-sm md:text-h2 mb-4">Page not found</h1>
            <div className="prose prose-headings:mt-[.6em] prose-headings:mb-[.3em] prose-headings:text-text-dark prose-h1:text-h1-sm md:prose-h1:text-h1 prose-h2:text-h2-sm md:prose-h2:text-h2 prose-h3:text-h3-sm md:prose-h3:text-h3 prose-p:text-h6-sm prose-p:text-text prose-a:text-text prose-img:max-w-full prose-img:rounded prose-strong:text-text-dark prose-hr:border-border prose-pre:rounded-lg prose-pre:bg-dark prose-li:text-text prose-blockquote:rounded-lg prose-blockquote:border prose-blockquote:border-l-[10px] prose-blockquote:border-primary prose-blockquote:bg-light prose-blockquote:px-8 prose-blockquote:py-10 prose-blockquote:font-secondary prose-blockquote:text-2xl prose-blockquote:not-italic prose-blockquote:text-text-dark prose-table:relative prose-table:overflow-hidden prose-table:before:absolute prose-table:before:top-0 prose-table:before:left-0 prose-table:before:h-full prose-table:before:w-full prose-table:before:rounded-[inherit] prose-table:before:border prose-table:before:border-border prose-table:before:content-[''] prose-thead:border-border prose-thead:bg-light prose-th:relative prose-th:z-10 prose-th:px-4 prose-th:py-[18px] prose-th:text-text prose-tr:border-border prose-td:relative prose-td:z-10 prose-td:px-3 prose-td:py-[18px] prose-td:text-text-dark max-w-none">
              <p>
                The page you are looking for might have been removed, had its
                name changed, or is temporarily unavailable.
              </p>
            </div>
            <Link
              href="/"
              className="from-primary-light to-primary mt-8 inline-block cursor-pointer rounded-full bg-linear-to-t px-8 py-3 font-normal text-[#fff] capitalize transition-all duration-300 select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
      <div
        className="absolute top-0 left-1/2 -z-20 size-160 -translate-x-1/2 -translate-y-1/2 blur-2xl xl:size-300"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
        }}
      />
    </section>
  );
}
