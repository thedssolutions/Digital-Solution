import { getContent } from "@/lib/nextContent";
import { CallToAction, PageHeader, RichText } from "@/components/Content";
import { FAQ } from "@/components/Sections";
import PricingPlans from "@/components/PricingPlans";

export async function generateMetadata() {
  const { data } = await getContent("pricing", "-index");
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
}

export default async function PricingPage() {
  const [{ data }, faq] = await Promise.all([
    getContent("pricing", "-index"),
    getContent("sections", "faq"),
  ]);

  return (
    <>
      <PageHeader
        title={data.page_header.title}
        subtitle={data.page_header.content}
      />
      <section className="relative pt-0 pb-16 xl:pb-19">
        <div className="mx-auto px-8 xl:max-w-330.5!">
          <div className="flex flex-col gap-10 lg:gap-16">
            <div className="mb-0 w-full">
              <PricingPlans plans={data.plans} labels={data.toggler} />
            </div>
          </div>
        </div>
      </section>
      {data.comparison.enable && (
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto px-8 xl:max-w-330.5!">
            <div className="flex flex-col items-center gap-y-5 text-center">
              <h2 className="text-text-dark text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
                <RichText>{data.comparison.title}</RichText>
              </h2>
            </div>
            <div className="border-border bg-light/70 overflow-x-auto rounded-3xl border">
              <table className="text-text w-full min-w-180 text-left">
                <thead>
                  <tr>
                    {data.comparison.headers.map((header) => (
                      <th className="text-text-dark p-5" key={header.label}>
                        {header.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.comparison.rows.map((row) => (
                    <tr className="border-border border-t" key={row.feature}>
                      <th className="text-text-dark p-5 font-medium">
                        {row.feature}
                      </th>
                      {row.values.map((value, index) => (
                        <td
                          className="p-5 text-center"
                          key={`${row.feature}-${index}`}
                        >
                          {typeof value === "boolean"
                            ? value
                              ? "✓"
                              : "—"
                            : value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
