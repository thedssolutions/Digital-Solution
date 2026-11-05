import Page from "../models/Page.js";
import pageCatalog from "../pageCatalog.json" with { type: "json" };

const publicFields =
  "path label published title description keywords canonicalUrl ogTitle ogDescription blocks updatedAt";
const cleanPath = (value) => {
  const path = String(value ?? "/").trim();
  if (!path.startsWith("/") || path.includes("..") || path.length > 500)
    throw new Error("Path must be a site path such as /about-us.");
  return path.replace(/\/+$/, "") || "/";
};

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
  const pages = await Page.find().sort({ path: 1 }).select(publicFields).lean();
  const saved = new Set(pages.map((page) => page.path));
  const catalog = pageCatalog
    .filter((page) => !saved.has(page.path))
    .map((page) => ({
      ...page,
      published: true,
      title: "",
      description: "",
      keywords: "",
      canonicalUrl: "",
      ogTitle: "",
      ogDescription: "",
      blocks: [],
    }));
  return res.json({
    pages: [...pages, ...catalog].sort((a, b) => a.path.localeCompare(b.path)),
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
