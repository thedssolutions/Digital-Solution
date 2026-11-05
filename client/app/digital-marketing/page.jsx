import Link from "next/link";
import { PageHeader } from "@/components/Content";
import { services } from "@/lib/websiteContent";

export const metadata = {
  title: "Digital Marketing",
  description:
    "Connected digital marketing services to help businesses reach their audiences and measure progress.",
};

export default function DigitalMarketingPage() {
  const marketingServices = services.filter((service) =>
    [
      "seo",
      "social-media-marketing",
      "google-ads",
      "meta-ads",
      "email-marketing",
      "local-seo",
      "b2b-lead-generation",
    ].includes(service.slug),
  );

  return (
    <>
      <PageHeader
        title="Digital marketing, connected to your goals"
        subtitle="Bring the right channels together around your audience, offer and business priorities."
      />
      <section className="relative py-16 pt-0 xl:py-19 xl:pt-0">
        <div className="mx-auto px-8 xl:max-w-330.5!">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {marketingServices.map((service) => (
              <article
                className="border-border bg-light rounded-2xl border p-6"
                key={service.slug}
              >
                <h2 className="text-h5 mb-3">{service.title}</h2>
                <p className="mb-5">{service.summary}</p>
                <Link
                  className="text-primary font-semibold hover:underline"
                  href={`/services/${service.slug}`}
                >
                  Learn more
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              className="from-primary-light to-primary inline-block cursor-pointer rounded-full bg-linear-to-t px-8 py-3 font-normal text-[#fff] capitalize transition-all duration-300 select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
              href="/contact"
            >
              Plan your marketing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
