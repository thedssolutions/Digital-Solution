import Service from "./models/Service.js";
import Industry from "./models/Industry.js";
import ContentMigration from "./models/ContentMigration.js";
import MarkdownContent from "./models/MarkdownContent.js";
import FooterSettings from "./models/FooterSettings.js";
import { parse } from "yaml";
import services from "./seeds/services.json" with { type: "json" };
import industries from "./seeds/industries.json" with { type: "json" };
import markdownEntries from "./seeds/markdown.json" with { type: "json" };
import footerDefaults from "./seeds/footer.json" with { type: "json" };

async function runOnce(key, migrate) {
  if (await ContentMigration.exists({ key })) return false;
  await migrate();
  try { await ContentMigration.create({ key }); }
  catch (error) { if (error.code !== 11000) throw error; }
  return true;
}

export async function migrateLegacyContent() {
  const migratedLibraries = await runOnce("client-library-content-v1", async () => {
  await Service.bulkWrite(services.map((item, order) => ({
    updateOne: {
      filter: { slug: item.slug },
      update: { $setOnInsert: { ...item, published: true, order } },
      upsert: true,
    },
  })), { ordered: false });
  await Industry.bulkWrite(industries.map((item, order) => ({
    updateOne: {
      filter: { slug: item.slug },
      update: { $setOnInsert: { ...item, published: true, order } },
      upsert: true,
    },
  })), { ordered: false });
  });
  if (migratedLibraries) console.log(`Imported ${services.length} legacy services and ${industries.length} industries into the CMS.`);

  const migratedMarkdown = await runOnce("markdown-content-v1", async () => {
    const operations = markdownEntries.map((entry, order) => {
      const data = parse(entry.frontmatter) || {};
      return { updateOne: {
        filter: { collection: entry.collection, slug: entry.slug },
        update: { $setOnInsert: { collection: entry.collection, slug: entry.slug, title: String(data.title || data.meta_title || entry.slug).slice(0, 300), data, body: entry.body, published: data.draft !== true, order } },
        upsert: true,
      } };
    });
    if (operations.length) await MarkdownContent.bulkWrite(operations, { ordered: false });
  });
  if (migratedMarkdown) console.log(`Imported ${markdownEntries.length} Markdown content records into the CMS.`);

  const migratedFooter = await runOnce("footer-settings-v1", async () => {
    await FooterSettings.updateOne({ key: "site-footer" }, { $setOnInsert: footerDefaults }, { upsert: true });
  });
  if (migratedFooter) console.log("Imported the initial footer settings into the CMS.");
}
