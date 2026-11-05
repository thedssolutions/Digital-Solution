import Link from "next/link";
import { getContent } from "@/lib/nextContent";
import { PageHeader, RichText } from "@/components/Content";

export async function generateMetadata() {
  const { data } = await getContent("about", "-index");
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
}

export default async function AboutUsPage() {
  const { data } = await getContent("about", "-index");
  const profile = data.agency_profile;
  const stats = data.stats;
  const values = data.core_values;

  return (
    <>
      {/* Same hero background as the Services page */}
      <PageHeader
        title={data.page_header.title}
        subtitle={data.page_header.subtitle}
      />

      {profile && (
        <section className="section pt-0">
          <div className="container">
            <div className="border-border bg-light grid gap-8 rounded-3xl border p-8 lg:grid-cols-2 lg:p-12">
              <div>
                <p className="text-primary mb-3 text-sm font-semibold tracking-wider uppercase">
                  {profile.label}
                </p>
                <h2 className="text-h3 mb-4">{profile.title}</h2>
                <p className="mb-0">{profile.content}</p>
              </div>
              <ul className="space-y-4 self-center">
                {profile.values?.map((value) => (
                  <li
                    key={value}
                    className="border-border bg-body text-text-dark flex items-center gap-3 rounded-2xl border px-5 py-4 font-medium"
                  >
                    <span className="bg-primary/15 text-primary grid size-7 shrink-0 place-items-center rounded-full text-sm">
                      ✓
                    </span>
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {stats?.enable && (
        <section className="section-sm">
          <div className="container grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.items.map((item) => (
              <div
                key={item.label}
                className="border-border bg-light rounded-2xl border p-6 text-center"
              >
                <strong className="text-primary block text-3xl font-bold">
                  {item.value}
                </strong>
                <span className="text-text-light text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {values?.enable && (
        <section className="section">
          <div className="container">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-primary mb-3 text-sm font-semibold tracking-wider uppercase">
                {values.badge}
              </p>
              <h2 className="text-h3 hasHighlight mb-3">
                <RichText>{values.title}</RichText>
              </h2>
              <p className="text-text-light">{values.subtitle}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {values.items.map((item) => (
                <article
                  key={item.title}
                  className="border-border bg-light flex items-center gap-4 rounded-2xl border p-6"
                >
                  <img src={item.logo} alt="" width={40} height={40} />
                  <h3 className="text-h6 mb-0">{item.title}</h3>
                </article>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link className="btn btn-primary" href="/contact">
                Talk to our team
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
