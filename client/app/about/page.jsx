import Link from "next/link";
import { getContent } from "@/lib/nextContent";
import { CallToAction, RichText } from "@/components/Content";
import { FAQ, Testimonials } from "@/components/Sections";

export async function generateMetadata() {
  const { data } = await getContent("about", "-index");
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
}

export default async function AboutPage() {
  const [about, testimonials, faq] = await Promise.all([
    getContent("about", "-index"),
    getContent("sections", "testimonial"),
    getContent("sections", "faq"),
  ]);
  const { data } = about;

  return (
    <>
      <section className="relative mb-0 overflow-hidden py-24 pt-30 lg:pt-40 lg:pb-37 xl:pt-50">
        <div className="relative mx-auto w-full px-8 xl:max-w-[1322px]">
          <div className="mx-auto max-w-4xl text-center">
            <p className="border-primary/25 bg-primary/10 text-primary mb-6 inline-block rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
              {data.agency_profile.label}
            </p>
            <h1 className="[&_strong]:text-primary mb-6">
              <RichText>{data.page_header.title}</RichText>
            </h1>
            <p className="text-text-light">{data.page_header.subtitle}</p>
            <Link
              className="from-primary-light to-primary mt-7 inline-block cursor-pointer rounded-full bg-linear-to-t px-8 py-3 font-normal text-[white] capitalize transition select-none hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
              href="/contact"
            >
              Talk to our team
            </Link>
          </div>
          <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
            <canvas className="heroSporeCanvas w-full opacity-70" />
          </div>
        </div>
      </section>
      {data.agency_profile && (
        <section className="relative pt-0 pb-16 xl:pb-19">
          <div className="mx-auto w-full px-8 xl:max-w-[1322px]">
            <div className="flex flex-col items-center gap-y-5 text-center">
              <p className="border-primary/25 bg-primary/10 text-primary mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
                OUR DIFFERENTIATORS
              </p>
              <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
                <RichText>{data.agency_profile.title}</RichText>
              </h2>
              <p className="text-text mx-auto text-lg lg:col-7">
                {data.agency_profile.content}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {data.agency_profile.values.map((value, index) => (
                <article
                  className="border-border bg-light/60 rounded-2xl border p-6"
                  key={value}
                >
                  <span
                    className="bg-primary/10 text-primary mb-4 grid size-11 place-items-center rounded-xl text-lg font-bold"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-h5 mb-0">{value}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {data.stats.enable && (
        <section className="relative pt-0 pb-16 xl:pb-19">
          <div className="mx-auto grid w-full grid-cols-2 gap-5 px-8 lg:grid-cols-4 xl:max-w-[1322px]">
            {data.stats.items.map((stat) => (
              <div
                className="border-border bg-light/60 rounded-2xl border p-7 text-center"
                key={stat.label}
              >
                <p className="text-h3 text-primary mb-2 font-bold">
                  {stat.value}
                </p>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {data.our_team.enable && (
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto w-full px-8 xl:max-w-[1322px]">
            <div className="flex flex-col items-center gap-y-5 text-center">
              <p className="border-primary/25 bg-primary/10 text-primary mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
                {data.our_team.badge}
              </p>
              <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
                <RichText>{data.our_team.title}</RichText>
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.our_team.members.map((member) => (
                <article
                  className="border-border bg-light/60 overflow-hidden rounded-2xl border text-center transition hover:-translate-y-1 hover:shadow-lg"
                  key={member.name}
                >
                  <Link
                    href={`/about/${member.role.includes("Co-Founder") ? "co-founder" : "team"}`}
                  >
                    <img
                      className="aspect-square w-full object-cover"
                      src={member.image}
                      alt={member.name}
                    />
                    <div className="p-5">
                      <h3 className="text-h5 mb-1">{member.name}</h3>
                      <p className="mb-3">{member.role}</p>
                      <span className="text-primary text-sm font-bold">
                        Meet the team <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {data.core_values.enable && (
        <section className="relative py-16 xl:py-19">
          <div className="mx-auto w-full px-8 xl:max-w-[1322px]">
            <div className="flex flex-col items-center gap-y-5 text-center">
              <p className="border-primary/25 bg-primary/10 text-primary mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
                {data.core_values.badge}
              </p>
              <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
                <RichText>{data.core_values.title}</RichText>
              </h2>
              <p className="text-text mx-auto text-lg lg:col-7">
                {data.core_values.subtitle}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.core_values.items.map((item) => (
                <div
                  className="border-border bg-light/60 flex items-center gap-4 rounded-2xl border p-6"
                  key={item.title}
                >
                  <img className="size-10" src={item.logo} alt="" />
                  <h3 className="text-h5">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="relative py-16 xl:py-19">
        <div className="mx-auto w-full px-8 xl:max-w-[1322px]">
          <div className="flex flex-col items-center gap-y-5 text-center">
            <p className="border-primary/25 bg-primary/10 text-primary mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
              SERVICES & EXECUTION
            </p>
            <h2 className="text-h3 lg:text-h2 [&_strong]:text-primary mx-auto mb-2 lg:col-10">
              Our Core Growth Disciplines
            </h2>
            <p className="text-text mx-auto text-lg lg:col-7">
              Explore the strategy, creative and technology capabilities we
              bring together for businesses.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                slug: "seo",
                icon: "🔍",
                title: "Search & Visibility",
                description:
                  "Build organic reach and connect with people looking for your services.",
              },
              {
                slug: "google-ads",
                icon: "🎯",
                title: "Performance Marketing",
                description:
                  "Plan measurable campaigns around audience intent and business goals.",
              },
              {
                slug: "social-media-marketing",
                icon: "📱",
                title: "Social & Content",
                description:
                  "Create a consistent brand presence across social channels.",
              },
              {
                slug: "web-development",
                icon: "💻",
                title: "Web & Digital Experience",
                description:
                  "Make it easier for visitors to understand your offer and take action.",
              },
            ].map((discipline) => (
              <Link
                className="group border-border bg-light/60 hover:border-primary/50 flex flex-col rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg"
                href={`/services/${discipline.slug}`}
                key={discipline.slug}
              >
                <span className="bg-primary/10 mb-5 grid size-12 place-items-center rounded-xl text-2xl">
                  {discipline.icon}
                </span>
                <h3 className="text-h5 group-hover:text-primary mb-3">
                  {discipline.title}
                </h3>
                <p className="mb-5 flex-1">{discipline.description}</p>
                <span className="text-primary text-sm font-bold">
                  Explore service <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Testimonials data={testimonials.data} />
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
