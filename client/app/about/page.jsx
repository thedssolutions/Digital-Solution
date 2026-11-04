import { getContent } from "@/lib/nextContent";
import { CallToAction, PageHeader, RichText } from "@/components/Content";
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
      <PageHeader
        title={data.page_header.title}
        subtitle={data.page_header.subtitle}
      />
      {data.agency_profile && (
        <section className="section pt-0">
          <div className="container">
            <div className="border-border bg-light/60 rounded-3xl border p-7 md:p-12">
              <p className="badge">{data.agency_profile.label}</p>
              <h2 className="title hasHighlight mt-4">
                <RichText>{data.agency_profile.title}</RichText>
              </h2>
              <p className="mt-5 max-w-4xl">{data.agency_profile.content}</p>
              <ul className="green-tick-list mt-8 grid gap-x-8 gap-y-3 md:grid-cols-3">
                {data.agency_profile.values.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
      {data.stats.enable && (
        <section className="section pt-0">
          <div className="container grid grid-cols-2 gap-5 lg:grid-cols-4">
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
        <section className="section">
          <div className="container">
            <div className="section-intro centralize">
              <p className="badge">{data.our_team.badge}</p>
              <h2 className="title hasHighlight">
                <RichText>{data.our_team.title}</RichText>
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.our_team.members.map((member) => (
                <article
                  className="border-border bg-light/60 overflow-hidden rounded-2xl border text-center"
                  key={member.name}
                >
                  <img
                    className="aspect-square w-full object-cover"
                    src={member.image}
                    alt={member.name}
                  />
                  <div className="p-5">
                    <h3 className="text-h5 mb-1">{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {data.core_values.enable && (
        <section className="section">
          <div className="container">
            <div className="section-intro centralize">
              <p className="badge">{data.core_values.badge}</p>
              <h2 className="title hasHighlight">
                <RichText>{data.core_values.title}</RichText>
              </h2>
              <p className="subtitle">{data.core_values.subtitle}</p>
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
      <Testimonials data={testimonials.data} />
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
