import Service from "./models/Service.js";
import Industry from "./models/Industry.js";
import ContentMigration from "./models/ContentMigration.js";
import services from "./seeds/services.json" with { type: "json" };
import industries from "./seeds/industries.json" with { type: "json" };

export async function migrateLegacyContent() {
  const key = "client-library-content-v1";
  if (await ContentMigration.exists({ key })) return;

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
  try {
    await ContentMigration.create({ key });
  } catch (error) {
    if (error.code !== 11000) throw error;
  }
  console.log(`Imported ${services.length} legacy services and ${industries.length} industries into the CMS.`);
}
