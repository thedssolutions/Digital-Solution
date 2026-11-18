import Link from "next/link";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, PageHeader, RichText } from "@/components/Content";
import { FAQ } from "@/components/Sections";
import { getPageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const { data } = await getContent("careers", "-index");
  return getPageMetadata("/careers", {
    title: data.meta_title ?? data.title,
    description: data.description,
  });
}

export default async function CareersPage() {
  const [careers, jobs, faq] = await Promise.all([
    getContent("careers", "-index"),
    getContentCollection("careers"),
    getContent("sections", "faq"),
  ]);
  const { data } = careers;

  return (
    <>
      <PageHeader title={data.page_header.title} />
      {data.gallery?.enable && (
        <section className="section pt-0">
          <div className="container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.gallery.items.map((image) => (
              <img
                className="h-full min-h-60 w-full rounded-2xl object-cover"
                src={image.src}
                alt={image.alt}
                key={image.src}
              />
            ))}
          </div>
        </section>
      )}
      {data.what_we_offer?.enable && (
        <section className="section">
          <div className="container">
            <div className="section-intro centralize">
              <h2 className="title">{data.what_we_offer.title}</h2>
              <p className="subtitle">{data.what_we_offer.subtitle}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {data.what_we_offer.offers.map((offer) => (
                <article
                  className="border-border bg-light/60 rounded-2xl border p-6"
                  key={offer.title}
                >
                  <img
                    className="mb-5 size-10"
                    src={offer.logo}
                    alt={`${offer.title} icon`}
                  />
                  <h3 className="text-h5 mb-4">{offer.title}</h3>
                  <ul className="space-y-2">
                    {offer.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {data.open_positions?.enable !== false && (
        <section className="section">
          <div className="container">
            <div className="section-intro centralize">
              <h2 className="title">Open Positions</h2>
            </div>
            <div className="mx-auto max-w-4xl space-y-4">
              {jobs.map((job) => (
                <Link
                  className="border-border bg-light/60 hover:border-primary flex flex-col justify-between gap-4 rounded-2xl border p-6 transition-colors md:flex-row md:items-center"
                  href={`/careers/${job.id}`}
                  key={job.id}
                >
                  <span>
                    <span className="text-h5 text-text-dark block">
                      <RichText>{job.data.title}</RichText>
                    </span>
                    <span className="mt-2 block">{job.data.description}</span>
                  </span>
                  <span className="text-primary whitespace-nowrap">
                    {job.data.type ?? "View role"} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
