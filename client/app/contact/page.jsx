import { getContent } from "@/lib/nextContent";
import { CallToAction, PageHeader } from "@/components/Content";
import { FAQ } from "@/components/Sections";
import ContactForm from "./ContactForm";

export async function generateMetadata() {
  const { data } = await getContent("contact", "-index");
  return {
    title: data.meta_title ?? data.title,
    description: data.description,
  };
}

export default async function ContactPage() {
  const [contact, faq] = await Promise.all([
    getContent("contact", "-index"),
    getContent("sections", "faq"),
  ]);
  const { data } = contact;

  return (
    <>
      <PageHeader
        title={data.page_header.title}
        subtitle={data.page_header.subtitle}
      />
      <section className="section pt-0">
        <div className="container">
          <div className="row g-7 max-lg:gap-5">
            <div className="col-12 lg:col-5">
              <div className="flex flex-col gap-5">
                {data.contact_info?.enable &&
                  data.contact_info.items.map((item) => {
                    const href =
                      item.link ??
                      (item.type === "email"
                        ? `mailto:${item.detail}`
                        : item.type === "phone"
                          ? `tel:${item.detail}`
                          : undefined);
                    return (
                      <a
                        key={`${item.type}-${item.title}`}
                        href={href}
                        className="group hover:ring-primary/50 flex flex-col gap-5 rounded-2xl bg-white/5 p-7 ring-1 ring-white/10 transition-all duration-300 hover:scale-[1.02] hover:bg-white/10 md:p-8"
                      >
                        <span
                          className="text-primary flex size-10 items-center justify-center text-2xl"
                          aria-hidden="true"
                        >
                          ✦
                        </span>
                        <span className="flex flex-col gap-3">
                          <span className="font-secondary text-text-dark text-2xl font-bold">
                            {item.title}
                          </span>
                          <span className="text-text text-lg">
                            {item.detail}
                          </span>
                        </span>
                      </a>
                    );
                  })}
              </div>
            </div>
            <div className="col-12 lg:col-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <FAQ data={faq.data} />
      <CallToAction />
    </>
  );
}
