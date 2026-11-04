import { marked } from "marked";
import { RichText, SmartLink } from "@/components/Content";

export function BusinessNeeds({ data }) {
  if (!data.enable) return null;

  return (
    <section className="section relative isolate overflow-hidden bg-body py-24 dark:bg-[#0d0e1a]">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize mb-16">
            <span className="badge">Success Strategy</span>
            <h2 className="title hasHighlight">
              <RichText>{data.title}</RichText>
            </h2>
            <p className="subtitle">The fundamental pillars of a successful digital presence.</p>
          </div>
          <div className="section-content">
            <div className="funnel-container">
              {data.items.map((item, index) => (
                <article
                  className={`funnel-item funnel-step-${index + 1}`}
                  key={item.number}
                >
                  <div className="funnel-item-bg-number">{item.number}</div>
                  
                  {/* Icons Group - Left */}
                  <div className="funnel-icons-group">
                    <img
                      className="h-12 w-auto object-contain brightness-110 filter dark:invert-0"
                      src={item.image}
                      alt=""
                    />
                  </div>

                  {/* Step Info - Center */}
                  <div className="funnel-center-group">
                    <span className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-2 opacity-80">
                      Step {item.number}
                    </span>
                    <h3 className="funnel-title">{item.title}</h3>
                  </div>

                  {/* Content - Right */}
                  <div className="funnel-right-group">
                    <p className="funnel-desc">{item.content}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 from-primary/10 size-300 rounded-full bg-radial to-transparent blur-3xl opacity-50 dark:from-primary/20" />
      </div>
    </section>
  );
}

export function Comparison({ data }) {
  if (!data.enable) return null;

  return (
    <section className="section relative isolate overflow-x-hidden">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2 className="title hasHighlight">
              <RichText>{data.title}</RichText>
            </h2>
          </div>
          <div className="section-content">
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
    <section className="section relative overflow-hidden">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2 className="title hasHighlight mx-auto lg:col-8">
              <RichText>{data.title}</RichText>
            </h2>
          </div>
          <div className="section-content">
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
                      <div className="vertical-bg-line relative flex flex-col gap-y-7">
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
                      className="btn btn-primary mt-12 py-4"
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
    <section className="section-sm pt-16 xl:pt-20">
      <div className="container">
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
    <section className="section relative">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2 className="title hasHighlight">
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
    <section className="section bg-light/30">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize mb-12">
            <span className="badge mb-4">Our Showcase</span>
            <h2 className="title hasHighlight">
              <RichText>{data.title ?? "Live Campaign Showcase"}</RichText>
            </h2>
            <p className="subtitle">
              Take a look at the impact of our strategic campaigns across different industries.
            </p>
          </div>
          <div className="section-content grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item) => (
              <div
                key={item.id}
                className="border-border bg-white overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/30"
              >
                <div className="relative overflow-hidden group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="p-6">
                  <span className="industry-badge">{item.industry}</span>
                  <h3 className="text-h5 text-text-dark mb-3 font-bold">
                    {item.title}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ClientVoices({ data }) {
  if (!data?.enable) return null;

  return (
    <section className="section relative overflow-hidden bg-light/30">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize mb-12">
            <span className="badge mb-4">Client Voices</span>
            <h2 className="title hasHighlight">
              <RichText>{data.title ?? "Loved by Businesses Across India"}</RichText>
            </h2>
            <p className="subtitle">Real feedback from business owners who transformed their growth with us.</p>
          </div>
          <div className="section-content grid gap-8 md:grid-cols-2">
            {data.testimonials.map((item) => (
              <article
                className="testimonial-card border-border bg-white rounded-2xl border p-10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/30"
                key={item.name}
              >
                <div className="star-rating mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="size-6 fill-current text-yellow-400"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-text-dark mb-10 text-xl italic leading-relaxed">
                  “{item.content}”
                </p>
                <div className="flex items-center gap-5 border-t border-border pt-8">
                  <img
                    className="size-16 rounded-full object-cover border-2 border-primary/10"
                    src={item.poster || "/images/avatar.png"}
                    alt={item.name}
                  />
                  <div>
                    <h3 className="text-h5 text-text-dark font-bold leading-tight mb-1">
                      {item.name}
                    </h3>
                    <p className="text-text-light text-base">
                      {item.designation}
                    </p>
                    <span className="text-primary text-xs font-bold uppercase tracking-[0.15em]">
                      {item.company || "Business Owner"}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      
      <div className="pointer-events-none absolute inset-0 -z-10 grid place-items-center opacity-30">
        <div className="from-primary/20 size-225 rounded-full bg-radial to-transparent blur-3xl" />
      </div>
    </section>
  );
}

export function FAQ({ data }) {
  if (!data.enable) return null;

  return (
    <section className="section">
      <div className="container">
        <div className="section-container grid lg:grid-cols-2">
          <div className="section-intro max-lg:text-center">
            <div className="sticky top-(--header-height)">
              <h2 className="title lg:ml-0">
                <RichText>{data.title}</RichText>
              </h2>
              <p className="subtitle lg:ml-0">{data.description}</p>
              {data.button?.enable && data.button.link && (
                <SmartLink
                  href={data.button.link}
                  className="btn btn-outline mt-9"
                >
                  {data.button.label}
                </SmartLink>
              )}
            </div>
          </div>
          <div className="section-content">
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
