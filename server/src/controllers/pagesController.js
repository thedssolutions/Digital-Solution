import Page from "../models/Page.js";
import BlogPost from "../models/BlogPost.js";
import Industry from "../models/Industry.js";
import MarkdownContent from "../models/MarkdownContent.js";
import Service from "../models/Service.js";
import SiteSettings from "../models/SiteSettings.js";
import pageCatalog from "../pageCatalog.json" with { type: "json" };

const publicFields =
  "path label published title description keywords canonicalUrl ogTitle ogDescription blocks updatedAt";
const pageDefaults = (page) => ({
  ...page,
  published: true,
  title: "",
  description: "",
  keywords: "",
  canonicalUrl: "",
  ogTitle: "",
  ogDescription: "",
  blocks: [],
});
const cleanPath = (value) => {
  const path = String(value ?? "/").trim();
  if (!path.startsWith("/") || path.includes("..") || path.length > 500)
    throw new Error("Path must be a site path such as /about-us.");
  return path.replace(/\/+$/, "") || "/";
};
const slugifyLocation = (name) =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const contentPagePath = ({ collection, slug }) =>
  collection === "pages"
    ? `/${slug}`
    : `/${collection === "about-pages" ? "about" : collection}/${slug}`;

export async function getPublishedPage(req, res) {
  try {
    const path = cleanPath(req.query.path);
    const page = await Page.findOne({ path, published: true })
      .select(publicFields)
      .lean();
    return res.json({ page: page ?? null });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
}

export async function listAdminPages(_req, res) {
  const [pages, blogPosts, industries, services, contentEntries, settings] =
    await Promise.all([
      Page.find().sort({ path: 1 }).select(publicFields).lean(),
      BlogPost.find({ published: true }).select("slug title").lean(),
      Industry.find({ published: true }).select("slug title").lean(),
      Service.find({ published: true }).select("slug title").lean(),
      MarkdownContent.find({
        collection: { $in: ["about-pages", "careers", "case-study", "pages"] },
        published: true,
      })
        .select("collection slug title data")
        .lean(),
      SiteSettings.findOne({ key: "site" }).select("data.locations").lean(),
    ]);
  const dynamicPages = [
    ...blogPosts.map(({ slug, title }) => ({
      path: `/blog/${slug}`,
      label: title,
    })),
    ...industries.map(({ slug, title }) => ({
      path: `/industries/${slug}`,
      label: title,
    })),
    ...services.map(({ slug, title }) => ({
      path: `/services/${slug}`,
      label: title,
    })),
    ...contentEntries.map((entry) => ({
      path: contentPagePath(entry),
      label: entry.title || entry.data?.title || entry.slug,
    })),
    ...(settings?.data?.locations?.domestic || [])
      .concat(settings?.data?.locations?.international || [])
      .filter((name) => typeof name === "string")
      .map((name) => ({
        path: `/digital-marketing/${slugifyLocation(name)}`,
        label: `Digital marketing in ${name}`,
      })),
  ];
  const catalog = [...pageCatalog, ...dynamicPages].map(pageDefaults);
  const pagesByPath = new Map(catalog.map((page) => [page.path, page]));
  pages.forEach((page) => pagesByPath.set(page.path, page));
  return res.json({
    pages: [...pagesByPath.values()].sort((a, b) =>
      a.path.localeCompare(b.path),
    ),
  });
}

export async function savePage(req, res) {
  try {
    const body = req.body ?? {};
    const path = cleanPath(body.path);
    if (!body.label || String(body.label).length > 160)
      return res
        .status(400)
        .json({ error: "Page label is required (max 160 characters)." });
    if (!Array.isArray(body.blocks) || body.blocks.length > 100)
      return res
        .status(400)
        .json({ error: "Blocks must be an array with at most 100 items." });
    const page = await Page.findOneAndUpdate(
      { path },
      {
        $set: {
          label: String(body.label).slice(0, 160),
          published: body.published !== false,
          title: String(body.title ?? "").slice(0, 300),
          description: String(body.description ?? "").slice(0, 1000),
          keywords: String(body.keywords ?? "").slice(0, 1000),
          canonicalUrl: String(body.canonicalUrl ?? "").slice(0, 1000),
          ogTitle: String(body.ogTitle ?? "").slice(0, 300),
          ogDescription: String(body.ogDescription ?? "").slice(0, 1000),
          blocks: body.blocks.map((block) => ({
            type: block.type,
            text: String(block.text ?? "").slice(0, 20000),
            level: Number(block.level) || 2,
            url: String(block.url ?? "").slice(0, 2000),
            alt: String(block.alt ?? "").slice(0, 500),
          })),
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    )
      .select(publicFields)
      .lean();
    return res.json({ page });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
}

export async function deletePage(req, res) {
  const page = await Page.findByIdAndDelete(req.params.id);
  if (!page) return res.status(404).json({ error: "Page not found." });
  return res.json({ ok: true });
}
