import Link from "next/link";
import { PageHeader } from "@/components/Content";

const policies = [
  {
    title: "Privacy Policy",
    description:
      "Learn how information is handled when you browse the site or contact DS Solution.",
    href: "/privacy-policy",
  },
  {
    title: "Terms and Conditions",
    description:
      "Review the general terms that apply to using this website and engaging our services.",
    href: "/term-and-condition",
  },
  {
    title: "Cancellation and Refund Policy",
    description:
      "Understand how cancellation and refund requests are handled for services.",
    href: "/cancellation-and-refund-policy",
  },
];

export const metadata = {
  title: "Legal Information",
  description: "Policies and terms for the DS Solution website and services.",
};

export default function LegalPage() {
  return (
    <>
      <PageHeader
        title="Legal information"
        subtitle="Find the policies and terms that explain how we work and how information is handled."
      />
      <section className="section pt-0">
        <div className="container">
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
            {policies.map((policy) => (
              <article
                className="border-border bg-light flex flex-col rounded-2xl border p-6"
                key={policy.href}
              >
                <h2 className="text-h5 mb-3">{policy.title}</h2>
                <p className="mb-6 flex-1">{policy.description}</p>
                <Link className="link font-semibold" href={policy.href}>
                  Read policy
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
