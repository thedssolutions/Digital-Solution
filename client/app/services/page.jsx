import Link from "next/link";
import { services } from "@/lib/websiteContent";
import ServicesDirectory from "./ServicesDirectory";

export const metadata = {
  title: "Digital Marketing & Business Services",
  description:
    "Explore digital marketing, design and development services from DS Solution.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section-ph relative mb-0 overflow-hidden pb-20">
        <div className="relative container">
          <nav
            className="text-text-light mb-10 text-sm"
            aria-label="Breadcrumb"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link className="text-primary hover:underline" href="/">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Services</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <h1 className="hasHighlight mb-6">
              Digital Marketing &amp; Growth Services
            </h1>
            <p className="text-text-light">
              Explore our marketing, design and technology services. Choose a
              category to find the support that fits your goals.
            </p>
          </div>
          <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
            <canvas className="heroSporeCanvas w-full opacity-70" />
          </div>
        </div>
      </section>
      <section className="section pt-0">
        <div className="container">
          <ServicesDirectory services={services} />
          <div className="bg-light border-border mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border p-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-h4 mb-2">Not sure where to start?</h2>
              <p className="mb-0">
                Tell us what you are working toward and we can discuss a
                suitable next step.
              </p>
            </div>
            <Link className="btn btn-primary shrink-0" href="/contact">
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
