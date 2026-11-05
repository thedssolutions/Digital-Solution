import Link from "next/link";
import { getContent, getContentCollection } from "@/lib/nextContent";
import { CallToAction, PageHeader, RichText } from "@/components/Content";
import { FAQ } from "@/components/Sections";

export async function generateMetadata() {
  const { data } = await getContent("careers", "-index");
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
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
        <section className="relative pt-0 pb-16 xl:pb-19">
          <div className="mx-auto grid w-full gap-4 px-8 sm:grid-cols-2 lg:grid-cols-4 xl:max-w-[1322px]">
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
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto w-full px-8 xl:max-w-[1322px]">
            <div className="flex flex-col items-center gap-y-5 text-center">
              <h2 className="text-h3 lg:text-h2 mx-auto mb-2 lg:col-10">
                {data.what_we_offer.title}
              </h2>
              <p className="text-text mx-auto text-lg lg:col-7">
                {data.what_we_offer.subtitle}
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {data.what_we_offer.offers.map((offer) => (
                <article
                  className="border-border bg-light/60 rounded-2xl border p-6"
                  key={offer.title}
                >
                  <img className="mb-5 size-10" src={offer.logo} alt="" />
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
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto w-full px-8 xl:max-w-[1322px]">
            <div className="flex flex-col items-center gap-y-5 text-center">
              <h2 className="text-h3 lg:text-h2 mx-auto mb-2 lg:col-10">
                Open Positions
              </h2>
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
