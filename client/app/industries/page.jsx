import Link from "next/link";
import { PageHeader } from "@/components/Content";
import { industries } from "@/lib/websiteContent";

export const metadata = {
  title: "Industries",
  description:
    "Explore the different business types DS Solution can support with digital marketing, design and development.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        title="Digital solutions for different industries"
        subtitle="We adapt the strategy to your audience, buying journey and goals. These are examples of business types our capabilities can support."
      />
      <section className="section pt-0">
        <div className="container">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <article
                className="border-border bg-light rounded-2xl border p-6"
                key={industry}
              >
                <span className="text-primary mb-4 block text-sm font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-h5 mb-0">{industry}</h2>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p>Have a different kind of business? Let us know what you need.</p>
            <Link className="btn btn-primary mt-3" href="/contact">
              Discuss your project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
