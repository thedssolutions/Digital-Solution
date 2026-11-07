import { getContentCollection } from "@/lib/nextContent";
import { getBlogPosts } from "@/lib/blog";
import { getSiteSettings } from "@/lib/siteSettings";

export default async function sitemap() {
  const [{ config }, posts, jobs, caseStudies, pages] = await Promise.all([
    getSiteSettings(),
    getBlogPosts(),
    getContentCollection("careers"),
    getContentCollection("case-study"),
    getContentCollection("pages"),
  ]);
  const routes = [
    "",
    "about",
    "services",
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
    "our-portfolio",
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
