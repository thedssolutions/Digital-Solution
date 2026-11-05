import { marked } from "marked";
import { RichText, SmartLink } from "@/components/Content";
import { ShowcaseMarquee, VoicesMarquee } from "@/components/MarqueeRows";

export function BusinessNeeds({ data }) {
  if (!data.enable) return null;

  const funnelStepClasses = [
    "w-full [clip-path:polygon(2%_0%,98%_0%,96%_100%,4%_100%)]",
    "w-[92%] [clip-path:polygon(2%_0%,98%_0%,96%_100%,4%_100%)]",
    "w-[84%] [clip-path:polygon(2%_0%,98%_0%,96%_100%,4%_100%)]",
    "w-[76%] [clip-path:polygon(2%_0%,98%_0%,96%_100%,4%_100%)]",
    "w-[68%]",
  ];

  return (
    <section className="bg-body relative isolate overflow-hidden py-24 dark:bg-[#0d0e1a]">
      <div className="mx-auto px-8 xl:max-w-330.5!">
        <div className="flex flex-col gap-10 lg:gap-16">
          <div className="mb-16 flex flex-col items-center gap-y-5 text-center">
            <span className="border-primary/25 bg-primary/10 text-primary mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
              Success Strategy
            </span>
            <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
              <RichText>{data.title}</RichText>
            </h2>
            <p className="text-text mx-auto text-lg lg:col-7">
              The fundamental pillars of a successful digital presence.
            </p>
          </div>
          <div className="mb-0">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 py-10">
              {data.items.map((item, index) => (
                <article
                  className={`border-border hover:border-primary/40 hover:bg-primary/5 dark:hover:border-primary relative isolate flex min-h-[120px] items-center justify-between gap-6 overflow-hidden rounded-xl border bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg max-[1024px]:w-full max-[1024px]:flex-col max-[1024px]:gap-6 max-[1024px]:px-6 max-[1024px]:py-10 max-[1024px]:text-center max-[1024px]:[clip-path:none] dark:border-white/5 dark:bg-[#121421] dark:hover:bg-[#1a1d2e] dark:hover:shadow-[0_0_30px_rgba(23,105,245,0.2)] ${funnelStepClasses[index] ?? ""}`}
                  key={item.number}
                >
                  <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[10rem] font-black text-transparent opacity-[0.03] select-none [-webkit-text-stroke:1px_var(--ds-strong)] dark:opacity-5 dark:[-webkit-text-stroke:1px_rgba(255,255,255,0.2)]">
                    {item.number}
                  </div>

                  {/* Icons Group - Left */}
                  <div className="flex w-40 shrink-0 items-center justify-center max-[1024px]:w-full">
                    <img
                      className="h-12 w-auto object-contain brightness-110 filter dark:invert-0"
                      src={item.image}
                      alt=""
                    />
                  </div>

                  {/* Step Info - Center */}
                  <div className="flex w-48 shrink-0 flex-col items-center justify-center text-center max-[1024px]:w-full">
                    <span className="text-primary mb-2 text-[10px] font-black tracking-[0.2em] uppercase opacity-80">
                      Step {item.number}
                    </span>
                    <h3 className="text-h5 text-text-dark font-bold tracking-widest uppercase dark:text-white">
                      {item.title}
                    </h3>
                  </div>

                  {/* Content - Right */}
                  <div className="flex w-full max-w-sm flex-col justify-center text-left max-[1024px]:max-w-full max-[1024px]:text-center">
                    <p className="text-text-light text-sm leading-relaxed dark:text-white/60">
                      {item.content}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="from-primary/10 dark:from-primary/20 absolute top-1/2 left-1/2 size-300 -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial to-transparent opacity-50 blur-3xl" />
      </div>
    </section>
  );
}

export function Comparison({ data }) {
  if (!data.enable) return null;

  return (
    <section className="relative isolate overflow-x-hidden py-16 xl:py-19">
      <div className="mx-auto px-8 xl:max-w-330.5!">
        <div className="flex flex-col gap-10 lg:gap-16">
          <div className="flex flex-col items-center gap-y-5 text-center">
            <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
              <RichText>{data.title}</RichText>
            </h2>
          </div>
          <div className="mb-0">
            <div className="flex flex-col gap-y-5 px-4">
              {data.items.map((item) => (
                <div
                  className="max-lg:border-border relative max-lg:rounded-4xl max-lg:border max-lg:py-8"
                  key={item.title}
                >
                  <div className="flex w-full flex-col items-center gap-y-8 lg:flex-row lg:justify-between">
                    <div className="border-border bg-body relative z-10 flex w-full max-w-70 items-center justify-center gap-x-2 rounded-full border px-4 py-2.5">
                      <span className="text-text-dark text-lg font-semibold">
                        {item.title}
                      </span>
                    </div>
                    <div className="flex items-center justify-start gap-3 lg:min-w-90 xl:gap-5">
                      {item.images?.slice(0, 5).map((src) => (
                        <img
                          className="max-h-12"
                          src={src}
                          alt={`${item.title} icon`}
                          key={src}
                        />
                      ))}
                    </div>
                    <div className="border-border bg-body relative z-10 flex w-full max-w-60 items-center justify-center gap-x-2 rounded-full border px-4 py-2.5">
                      <span className="text-text text-base font-normal">
                        <span className="font-secondary text-h6 text-secondary font-bold">
                          {item.price}
                        </span>{" "}
                        {data.price_suffix ?? "/Per Month"}
                      </span>
                    </div>
                  </div>
                  <div className="absolute inset-0 -z-10 hidden items-center xl:flex">
                    <div className="border-border w-full border-t border-dashed" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 -z-10 grid size-full place-items-center">
        <div className="from-primary-light/30 size-225 rounded-full bg-radial from-0% to-transparent to-70%" />
      </div>
    </section>
  );
}

export function Story({ data }) {
  if (!data.enable) return null;

  return (
    <section className="relative overflow-hidden py-16 xl:py-19">
      <div className="mx-auto px-8 xl:max-w-330.5!">
        <div className="flex flex-col gap-10 lg:gap-16">
          <div className="flex flex-col items-center gap-y-5 text-center">
            <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-8 lg:col-10">
              <RichText>{data.title}</RichText>
            </h2>
          </div>
          <div className="mb-0">
            <hr className="h-px border-0 bg-linear-to-r from-transparent from-3% via-white/40 to-transparent to-97%" />
            <div className="relative mx-auto max-w-220">
              <div className="border-text/10 border-x p-6 py-20 xl:px-15">
                <div className="mx-auto flex flex-col items-center text-center lg:max-w-3xl">
                  <img
                    className="mb-7 size-52 rounded-full"
                    src={data.ceo.image}
                    alt={data.ceo.name}
                  />
                  <p className="text-text-dark font-semibold">
                    {data.ceo.name}
                  </p>
                  <p className="text-text-dark text-sm">{data.ceo.role}</p>
                  <div
                    className="content text-h6 mx-auto mt-12 mb-17 text-left"
                    dangerouslySetInnerHTML={{ __html: data.letter }}
                  />
                  {data.letter_points?.length > 0 && (
                    <>
                      <div className="text-h6 text-text-dark mb-7 text-center font-semibold">
                        {data.letter_points_title ?? "Here's how we do it:"}
                      </div>
                      <div className="before:bg-primary/20 relative isolate flex flex-col gap-y-7 before:absolute before:top-0 before:left-1/2 before:-z-10 before:h-full before:w-px before:-translate-x-1/2 before:content-['']">
                        {data.letter_points.map((point) => (
                          <div
                            className="border-border from-border to-body text-text-dark relative z-10 flex w-full items-center justify-center gap-x-2 rounded-full border bg-linear-to-tl px-8 py-2.5 font-semibold"
                            key={point}
                          >
                            {point}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  {data.closing_content && (
                    <p className="text-h6 mt-15">{data.closing_content}</p>
                  )}
                  {data.button?.enable && data.button.link && (
                    <SmartLink
                      href={data.button.link}
                      className="mt-12 inline-block cursor-pointer rounded-full bg-[linear-gradient(0deg,var(--color-primary-light)_0%,var(--color-primary)_100%)] px-8 py-4 font-normal text-[color:white] capitalize transition select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125 hover:transition-all hover:duration-300"
                    >
                      {data.button.label}
                    </SmartLink>
                  )}
                </div>
              </div>
            </div>
            <hr className="h-px border-0 bg-linear-to-r from-transparent from-3% via-white/40 to-transparent to-97%" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 -z-10 grid size-full translate-y-10 place-items-center">
        <div className="from-primary/40 size-180 rounded-full bg-radial from-0% to-transparent to-70% xl:size-300" />
      </div>
    </section>
  );
}

export function TrustedBrands({ data }) {
  if (!data.enable) return null;

  return (
    <section className="py-10 pt-16 xl:py-16 xl:pt-20">
      <div className="mx-auto px-8 xl:max-w-330.5!">
        <p className="text-text-light mb-10 text-center">
          <RichText>{data.title}</RichText>
        </p>
        <div
          className="flex flex-wrap items-center justify-center gap-10 xl:gap-x-16 [&>img]:lg:h-8"
          data-trusted-brands-images={JSON.stringify(
            data.images.map((image) => image.src),
          )}
        ></div>
      </div>
    </section>
  );
}

export function Testimonials({ data }) {
  if (!data.enable) return null;

  return (
    <section className="relative py-16 xl:py-19">
      <div className="mx-auto px-8 xl:max-w-330.5!">
        <div className="flex flex-col gap-10 lg:gap-16">
          <div className="flex flex-col items-center gap-y-5 text-center">
            <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
              <RichText>{data.title}</RichText>
            </h2>
          </div>
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {data.testimonials.map((item) => (
              <article
                className="border-border bg-light/60 overflow-hidden rounded-2xl border"
                key={item.name}
              >
                <img
                  className="aspect-video w-full object-cover"
                  src={item.poster}
                  alt=""
                />
                <div className="p-6">
                  <p className="text-text-dark mb-5">“{item.content}”</p>
                  <h3 className="text-h5">{item.name}</h3>
                  <p>{item.designation}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 grid place-items-center">
        <div className="from-primary/25 size-180 rounded-full bg-radial to-transparent blur-2xl xl:size-225" />
      </div>
    </section>
  );
}

export function CampaignShowcase({ data }) {
  if (!data?.enable) return null;

  return (
    <section className="bg-light/30 relative overflow-hidden py-16 xl:py-19">
      <div className="mx-auto px-8 xl:max-w-330.5!">
        <div className="flex flex-col gap-10 lg:gap-16">
          <div className="mb-12 flex flex-col items-center gap-y-5 text-center">
            <span className="border-primary/25 bg-primary/10 text-primary mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
              Our Showcase
            </span>
            <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
              <RichText>{data.title ?? "Live Campaign Showcase"}</RichText>
            </h2>
            <p className="text-text mx-auto text-lg lg:col-7">
              {data.description}
            </p>
          </div>
        </div>
      </div>
      {/* full-bleed: 3 rows -> L to R, R to L, L to R */}
      <ShowcaseMarquee rows={data.rows} />
    </section>
  );
}

export function ClientVoices({ data }) {
  if (!data?.enable) return null;

  return (
    <section className="bg-light/30 relative overflow-hidden py-16 xl:py-19">
      <div className="mx-auto px-8 xl:max-w-330.5!">
        <div className="flex flex-col gap-10 lg:gap-16">
          <div className="mb-12 flex flex-col items-center gap-y-5 text-center">
            <span className="border-primary/25 bg-primary/10 text-primary mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
              Client Voices
            </span>
            <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
              <RichText>
                {data.title ?? "Loved by Businesses Across India"}
              </RichText>
            </h2>
            <p className="text-text mx-auto text-lg lg:col-7">
              {data.description}
            </p>
          </div>
        </div>
      </div>
      {/* full-bleed: 2 rows -> L to R, R to L */}
      <VoicesMarquee rows={data.rows} />

      <div className="pointer-events-none absolute inset-0 -z-10 grid place-items-center opacity-30">
        <div className="from-primary/20 size-225 rounded-full bg-radial to-transparent blur-3xl" />
      </div>
    </section>
  );
}

export function FAQ({ data }) {
  if (!data.enable) return null;

  return (
    <section className="relative py-16 xl:py-19">
      <div className="mx-auto px-8 xl:max-w-330.5!">
        <div className="grid flex-col gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-lg:text-center">
            <div className="sticky top-(--header-height)">
              <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10 lg:ml-0">
                <RichText>{data.title}</RichText>
              </h2>
              <p className="text-text mx-auto text-lg lg:col-7 lg:ml-0">
                {data.description}
              </p>
              {data.button?.enable && data.button.link && (
                <SmartLink
                  href={data.button.link}
                  className="border-text text-text-light hover:border-primary hover:bg-primary mt-9 inline-block cursor-pointer rounded-full border-[1.5px] bg-transparent px-8 py-3 font-normal capitalize transition-all duration-300 select-none hover:text-white hover:shadow-[0_0_15px_var(--color-primary)]"
                >
                  {data.button.label}
                </SmartLink>
              )}
            </div>
          </div>
          <div className="mb-0">
            <div className="space-y-4">
              {data.items.map((item) => (
                <details
                  className="border-border bg-light/60 rounded-2xl border p-5"
                  key={item.question}
                >
                  <summary className="text-text-dark cursor-pointer font-semibold">
                    {item.question}
                  </summary>
                  <div className="mt-4">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: marked.parseInline(item.answer),
                      }}
                    />
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
