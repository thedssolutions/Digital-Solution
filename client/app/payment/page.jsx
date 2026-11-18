import Link from "next/link";
import { PageHeader } from "@/components/Content";
import { getPageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  return getPageMetadata("/payment", {
    title: "Pay Online",
    description:
      "Information for clients making a payment to DS Solution using an approved invoice or payment link.",
  });
}

export default function PaymentPage() {
  return (
    <>
      <PageHeader
        title="Payment information"
        subtitle="A clear and secure payment process starts with an approved invoice or payment link from our team."
      />
      <section className="section pt-0">
        <div className="container">
          <div className="bg-light border-border mx-auto max-w-3xl rounded-3xl border p-8 md:p-12">
            <h2 className="text-h4 mb-5">Paying an invoice?</h2>
            <ol className="text-text space-y-4">
              <li>
                <strong className="text-text-dark">1. Check the invoice</strong>
                <br />
                Confirm the business name, amount, reference and due date.
              </li>
              <li>
                <strong className="text-text-dark">
                  2. Use the approved payment instructions
                </strong>
                <br />
                Follow the payment link or instructions supplied directly with
                your invoice by DS Solution.
              </li>
              <li>
                <strong className="text-text-dark">
                  3. Need help or a receipt?
                </strong>
                <br />
                Contact our team and include your invoice reference.
              </li>
            </ol>
            <p className="border-border mt-7 border-t pt-6 text-sm">
              This page does not collect card or bank details. For your
              protection, only use payment instructions shared directly by DS
              Solution.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="btn btn-primary" href="/contact">
                Contact us
              </Link>
              <Link className="btn btn-outline" href="/pricing">
                View services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
