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
      <section className="relative mb-0 overflow-hidden pt-30 pb-28 lg:pt-40 lg:pb-37 xl:pt-50">
        <div className="relative mx-auto px-8 xl:max-w-[1322px]">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6">Digital Marketing &amp; Growth Services</h1>
            <p className="text-text-light">
              Explore our marketing, design and technology services. Choose a
              category to find the support that fits your goals.
            </p>
          </div>
          <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
            <canvas className="heroSporeCanvas w-full opacity-70" />
          </div>
        </div>
        <div
          className="absolute top-0 left-1/2 -z-20 size-160 -translate-x-1/2 -translate-y-1/2 blur-2xl xl:size-300"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
          }}
        />
      </section>
      <section className="relative py-0">
        <div className="mx-auto px-8 xl:max-w-[1322px]">
          <ServicesDirectory services={services} />
          <div className="bg-light border-border mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border p-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-h4 mb-2">Not sure where to start?</h2>
              <p className="mb-0">
                Tell us what you are working toward and we can discuss a
                suitable next step.
              </p>
            </div>
            <Link
              className="inline-block shrink-0 cursor-pointer rounded-full bg-[linear-gradient(0deg,var(--color-primary-light)_0%,var(--color-primary)_100%)] px-8 py-3 font-normal text-[#fff] capitalize transition-all duration-300 select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
              href="/contact"
            >
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
