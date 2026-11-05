import config from "@/config/config.json";
import { getContentCollection } from "@/lib/nextContent";
import { aboutPages, services } from "@/lib/websiteContent";

export default async function sitemap() {
  const [posts, jobs, caseStudies, pages] = await Promise.all([
    getContentCollection("blog"),
    getContentCollection("careers"),
    getContentCollection("case-study"),
    getContentCollection("pages"),
  ]);
  const routes = [
    "",
    "about",
    // ...aboutPages.map((page) => `about/${page.slug}`),
    "services",
    // ...services.map((service) => `services/${service.slug}`),
    "industries",
    "legal",
    "tools",
    "smm",
    "payment",
    "digital-marketing",
    "features",
    "integrations",
    "pricing",
    "contact",
    "blog",
    "careers",
    "case-study",
    "portfolio",
    ...pages.map((page) => page.id),
    ...posts.map((post) => `blog/${post.id}`),
    ...jobs.map((job) => `careers/${job.id}`),
    ...caseStudies.map((study) => `case-study/${study.id}`),
  ];

  return routes.map((route) => ({
    url: new URL(route, `${config.site.base_url}/`).toString(),
    lastModified: new Date(),
  }));
}
