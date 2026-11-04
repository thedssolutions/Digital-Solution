import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/Content";
import { services } from "@/lib/websiteContent";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHeader title={service.title} subtitle={service.summary} />
      <section className="section pt-0">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <p className="badge mb-4">A clear plan. Work that fits.</p>
              <h2 className="text-h3 mb-5">
                Make the next move with confidence
              </h2>
              <p className="mb-8">
                Every business starts from a different place. We begin by
                understanding your audience, current activity and priorities,
                then shape the work around what is most useful to do next.
              </p>
              <h3 className="text-h5 mb-4">Areas we can work on together</h3>
              <ul className="text-text space-y-3">
                {service.capabilities.map((capability) => (
                  <li className="flex gap-3" key={capability}>
                    <span className="text-primary" aria-hidden="true">
                      +
                    </span>
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="bg-light border-border rounded-3xl border p-8">
              <h3 className="text-h4 mb-5">How we get started</h3>
              <ol className="text-text space-y-5">
                <li>
                  <strong className="text-text-dark block">01. Listen</strong>
                  We learn about your goals, audience and current setup.
                </li>
                <li>
                  <strong className="text-text-dark block">02. Plan</strong>
                  We agree priorities, deliverables and how progress will be
                  reviewed.
                </li>
                <li>
                  <strong className="text-text-dark block">03. Improve</strong>
                  We deliver, measure and adjust the work together.
                </li>
              </ol>
              <Link
                className="btn btn-primary mt-8 w-full text-center"
                href="/contact"
              >
                Discuss this service
              </Link>
            </aside>
          </div>
          <div className="border-border mt-12 border-t pt-8">
            <Link className="link font-semibold" href="/services">
              View all services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
