import Link from "next/link";
import { PageHeader } from "@/components/Content";

const focusAreas = [
  {
    title: "Content & community",
    description:
      "Build a steady publishing rhythm with useful, on-brand content and thoughtful community management.",
  },
  {
    title: "Paid social campaigns",
    description:
      "Support launches and lead generation with audience-led campaigns and creative testing.",
  },
  {
    title: "Reporting & learning",
    description:
      "Review the signals that matter, share what is working and use those learnings to guide the next cycle.",
  },
];

export const metadata = {
  title: "Social Media Marketing",
  description:
    "Social media planning, content, paid campaigns and reporting shaped around your business goals.",
};

export default function SmmPage() {
  return (
    <>
      <PageHeader
        title="Social media marketing that feels like your brand"
        subtitle="Build a more consistent presence with a practical mix of content, community and campaign support."
      />
      <section className="section pt-0">
        <div className="container">
          <div className="grid gap-5 md:grid-cols-3">
            {focusAreas.map((area) => (
              <article
                className="border-border bg-light rounded-2xl border p-7"
                key={area.title}
              >
                <h2 className="text-h5 mb-3">{area.title}</h2>
                <p className="mb-0">{area.description}</p>
              </article>
            ))}
          </div>
          <div className="bg-light border-border mt-10 rounded-3xl border p-8 text-center md:p-12">
            <h2 className="text-h3 mb-4">A scope that fits your needs</h2>
            <p className="mx-auto mb-7 max-w-2xl">
              Channel mix, content volume and campaign requirements vary by
              business. We will discuss your goals and prepare a clear scope
              before work begins.
            </p>
            <Link className="btn btn-primary" href="/contact">
              Request a tailored plan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
