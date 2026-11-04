import { marked } from "marked";
import { RichText } from "@/components/Content";

export function BusinessNeeds({ data }) {
  if (!data.enable) return null;

  return (
    <section className="section relative isolate">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2 className="title hasHighlight">
              <RichText>{data.title}</RichText>
            </h2>
          </div>
          <div className="section-content">
            <div className="flex flex-col gap-y-2 px-4">
              {data.items.map((item) => (
                <article
                  className="border-border bg-light/60 flex flex-col items-center gap-5 rounded-2xl border p-6 text-center md:flex-row md:text-left"
                  key={item.number}
                >
                  <img
                    className="size-24 object-contain"
                    src={item.image}
                    alt=""
                  />
                  <span className="bg-primary grid size-12 shrink-0 place-items-center rounded-full text-white">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-h5 mb-2">{item.title}</h3>
                    <p>{item.content}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 -z-10 grid size-full place-items-center">
        <div className="from-primary/30 size-225 rounded-full bg-radial from-0% to-transparent to-70%" />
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
                    <a
                      href={data.button.link}
                      className="btn btn-primary mt-12 py-4"
                    >
                      {data.button.label}
                    </a>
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
                <a href={data.button.link} className="btn btn-outline mt-9">
                  {data.button.label}
                </a>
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
