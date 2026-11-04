import config from "@/config/config.json";
import { getContentCollection } from "@/lib/nextContent";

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
