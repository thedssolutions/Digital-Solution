import Service from "./models/Service.js";
import Industry from "./models/Industry.js";
import ContentMigration from "./models/ContentMigration.js";
import MarkdownContent from "./models/MarkdownContent.js";
import FooterSettings from "./models/FooterSettings.js";
import PageSection from "./models/PageSection.js";
import SiteSettings from "./models/SiteSettings.js";
import BlogPost from "./models/BlogPost.js";
import PortfolioProject from "./models/PortfolioProject.js";
import { parse } from "yaml";
import services from "./seeds/services.json" with { type: "json" };
import industries from "./seeds/industries.json" with { type: "json" };
import markdownEntries from "./seeds/markdown.json" with { type: "json" };
import footerDefaults from "./seeds/footer.json" with { type: "json" };
import smmPlans from "./seeds/smmPlans.json" with { type: "json" };
import siteSettings from "./seeds/siteSettings.json" with { type: "json" };
import aboutPages from "./seeds/aboutPages.json" with { type: "json" };
import portfolioProjects from "./seeds/portfolio.json" with { type: "json" };
import smmContent from "./seeds/smmContent.json" with { type: "json" };
import legalContent from "./seeds/legalContent.json" with { type: "json" };

async function runOnce(key, migrate) {
  if (await ContentMigration.exists({ key })) return false;
  await migrate();
  try {
    await ContentMigration.create({ key });
  } catch (error) {
    if (error.code !== 11000) throw error;
  }
  return true;
}

export async function migrateLegacyContent() {
  const migratedSiteSettings = await runOnce("site-settings-v1", async () => {
    await SiteSettings.updateOne(
      { key: "site" },
      { $setOnInsert: { key: "site", data: siteSettings } },
      { upsert: true },
    );
  });
  if (migratedSiteSettings)
    console.log("Imported the initial site configuration into the CMS.");

  const migratedBlogPosts = await runOnce("blog-posts-v1", async () => {
    const blogEntries = markdownEntries.filter(
      (entry) => entry.collection === "blog" && entry.slug !== "-index",
    );
    await BlogPost.bulkWrite(
      blogEntries.map((entry, order) => {
        const data = parse(entry.frontmatter) || {};
        return {
          updateOne: {
            filter: { slug: entry.slug },
            update: {
              $setOnInsert: {
                slug: entry.slug,
                title: String(data.title || entry.slug).slice(0, 180),
                summary: String(data.description || "").slice(0, 1000),
                content: entry.body,
                image: String(data.image || "").slice(0, 2000),
                author: String(data.author || "").slice(0, 120),
                data,
                published: data.draft !== true,
                order,
              },
            },
            upsert: true,
          },
        };
      }),
      { ordered: false },
    );
  });
  if (migratedBlogPosts)
    console.log("Imported published blog articles into the Blog CMS.");

  const migratedPortfolio = await runOnce("portfolio-projects-v1", async () => {
    await PortfolioProject.bulkWrite(
      portfolioProjects.map((project, order) => ({
        updateOne: {
          filter: { slug: project.slug },
          update: {
            $setOnInsert: { ...project, published: true, order },
          },
          upsert: true,
        },
      })),
      { ordered: false },
    );
  });
  if (migratedPortfolio)
    console.log(
      `Imported ${portfolioProjects.length} portfolio projects into the CMS.`,
    );

  const migratedAboutPages = await runOnce("about-pages-v1", async () => {
    await MarkdownContent.bulkWrite(
      aboutPages.map(({ slug, data }, order) => ({
        updateOne: {
          filter: { collection: "about-pages", slug },
          update: {
            $setOnInsert: {
              collection: "about-pages",
              slug,
              title: data.title,
              data,
              body: "",
              published: true,
              order,
            },
          },
          upsert: true,
        },
      })),
      { ordered: false },
    );
  });
  if (migratedAboutPages)
    console.log(`Imported ${aboutPages.length} about pages into the CMS.`);

  const migratedLibraries = await runOnce(
    "client-library-content-v1",
    async () => {
      await Service.bulkWrite(
        services.map((item, order) => ({
          updateOne: {
            filter: { slug: item.slug },
            update: { $setOnInsert: { ...item, published: true, order } },
            upsert: true,
          },
        })),
        { ordered: false },
      );
      await Industry.bulkWrite(
        industries.map((item, order) => ({
          updateOne: {
            filter: { slug: item.slug },
            update: { $setOnInsert: { ...item, published: true, order } },
            upsert: true,
          },
        })),
        { ordered: false },
      );
    },
  );
  if (migratedLibraries)
    console.log(
      `Imported ${services.length} legacy services and ${industries.length} industries into the CMS.`,
    );

  const migratedMarkdown = await runOnce("markdown-content-v2", async () => {
    const operations = markdownEntries.map((entry, order) => {
      const data = parse(entry.frontmatter) || {};
      return {
        updateOne: {
          filter: { collection: entry.collection, slug: entry.slug },
          update: {
            $setOnInsert: {
              collection: entry.collection,
              slug: entry.slug,
              title: String(data.title || data.meta_title || entry.slug).slice(
                0,
                300,
              ),
              data,
              body: entry.body,
              published: data.draft !== true,
              order,
            },
          },
          upsert: true,
        },
      };
    });
    if (operations.length)
      await MarkdownContent.bulkWrite(operations, { ordered: false });

    const testimonial = markdownEntries.find(
      (entry) =>
        entry.collection === "sections" && entry.slug === "testimonial",
    );
    if (testimonial) {
      const existing = await MarkdownContent.findOne({
        collection: testimonial.collection,
        slug: testimonial.slug,
      }).lean();
      if (
        existing?.title === "testimonial" &&
        existing.body === "" &&
        existing.data?.enable === false &&
        existing.data?.title === "" &&
        Array.isArray(existing.data?.testimonials) &&
        existing.data.testimonials.length === 0
      ) {
        const data = parse(testimonial.frontmatter) || {};
        await MarkdownContent.updateOne(
          { _id: existing._id },
          {
            $set: {
              title: String(
                data.title || data.meta_title || testimonial.slug,
              ).slice(0, 300),
              data,
              body: testimonial.body,
            },
          },
        );
      }
    }
  });
  if (migratedMarkdown)
    console.log(
      `Imported ${markdownEntries.length} Markdown content records into the CMS.`,
    );

  const migratedFaqSection = await runOnce("faq-section-v1", async () => {
    const entry = markdownEntries.find(
      (item) => item.collection === "sections" && item.slug === "faq",
    );
    if (!entry) throw new Error("The FAQ section seed is missing.");

    const data = parse(entry.frontmatter) || {};
    await MarkdownContent.updateOne(
      { collection: entry.collection, slug: entry.slug },
      {
        $set: {
          title: String(data.title || entry.slug).slice(0, 300),
          data,
          body: entry.body,
          published: data.draft !== true,
          order: markdownEntries.indexOf(entry),
        },
      },
      { upsert: true },
    );
  });
  if (migratedFaqSection)
    console.log("Updated the FAQ section from the current site content.");

  const migratedComparisonSection = await runOnce(
    "comparison-section-v1",
    async () => {
      const entry = markdownEntries.find(
        (item) =>
          item.collection === "sections" && item.slug === "comparison-row",
      );
      if (!entry) throw new Error("The comparison section seed is missing.");

      const data = parse(entry.frontmatter) || {};
      await MarkdownContent.updateOne(
        { collection: entry.collection, slug: entry.slug },
        {
          $set: {
            title: String(data.title || entry.slug).slice(0, 300),
            data,
            body: entry.body,
            published: data.draft !== true,
            order: markdownEntries.indexOf(entry),
          },
        },
        { upsert: true },
      );
    },
  );
  if (migratedComparisonSection)
    console.log(
      "Updated the comparison section from the current site content.",
    );

  const migratedFooter = await runOnce("footer-settings-v1", async () => {
    await FooterSettings.updateOne(
      { key: "site-footer" },
      { $setOnInsert: footerDefaults },
      { upsert: true },
    );
  });
  if (migratedFooter)
    console.log("Imported the initial footer settings into the CMS.");

  const migratedContactDetails = await runOnce(
    "contact-details-v4",
    async () => {
      const contactEntry = markdownEntries.find(
        (entry) => entry.collection === "contact" && entry.slug === "-index",
      );
      if (!contactEntry) throw new Error("The contact page seed is missing.");

      const contactData = parse(contactEntry.frontmatter) || {};
      if (!Array.isArray(contactData.contact_info?.items)) {
        throw new Error("The contact page seed has invalid contact details.");
      }

      await Promise.all([
        FooterSettings.updateOne(
          { key: "site-footer" },
          {
            $set: {
              email: footerDefaults.email,
              phone: footerDefaults.phone,
              secondaryEmail: footerDefaults.secondaryEmail,
              secondaryPhone: footerDefaults.secondaryPhone,
              tertiaryPhone: footerDefaults.tertiaryPhone,
            },
          },
        ),
        SiteSettings.updateOne(
          { key: "site" },
          {
            $set: {
              "data.config.params.footer_email":
                siteSettings.config.params.footer_email,
              "data.config.params.footer_phone":
                siteSettings.config.params.footer_phone,
              "data.config.params.footer_email_secondary":
                siteSettings.config.params.footer_email_secondary,
              "data.config.params.footer_phone_secondary":
                siteSettings.config.params.footer_phone_secondary,
              "data.config.params.footer_phone_tertiary":
                siteSettings.config.params.footer_phone_tertiary,
            },
          },
        ),
        MarkdownContent.updateOne(
          { collection: "contact", slug: "-index" },
          { $set: { "data.contact_info": contactData.contact_info } },
        ),
      ]);
    },
  );
  if (migratedContactDetails)
    console.log("Updated the published contact email and phone details.");

  const migratedContactAddress = await runOnce(
    "contact-address-v5",
    async () => {
      const contactEntry = markdownEntries.find(
        (entry) => entry.collection === "contact" && entry.slug === "-index",
      );
      if (!contactEntry) throw new Error("The contact page seed is missing.");

      const contactData = parse(contactEntry.frontmatter) || {};
      const address = contactData.contact_info?.items?.find(
        (item) => item.type === "address",
      )?.detail;
      if (typeof address !== "string" || !address.trim()) {
        throw new Error("The contact page seed has no office address.");
      }

      const contactUpdate = await MarkdownContent.updateOne(
        {
          collection: "contact",
          slug: "-index",
          "data.contact_info.items.type": "address",
        },
        {
          $set: { "data.contact_info.items.$[address].detail": address },
        },
        { arrayFilters: [{ "address.type": "address" }] },
      );
      if (!contactUpdate.matchedCount) {
        throw new Error("The published contact address could not be updated.");
      }

      await FooterSettings.updateOne(
        { key: "site-footer" },
        { $set: { address: footerDefaults.address } },
        { upsert: true },
      );
    },
  );
  if (migratedContactAddress)
    console.log("Updated the published contact page and footer addresses.");

  const migratedPageSections = await runOnce(
    "managed-page-sections-v2",
    async () => {
      const pageMap = new Map([
        ["homepage", "home"],
        ["about", "about"],
        ["pricing", "pricing"],
      ]);
      const sourcePages = markdownEntries.filter(
        (entry) =>
          (pageMap.has(entry.collection) && entry.slug === "-index") ||
          (entry.collection === "sections" && entry.slug === "our-story"),
      );
      const operations = sourcePages.flatMap((entry) => {
        const page =
          entry.collection === "sections"
            ? "founder"
            : pageMap.get(entry.collection);
        const data = parse(entry.frontmatter) || {};
        const excluded = new Set([
          "title",
          "meta_title",
          "description",
          "image",
          "draft",
        ]);
        if (page === "founder")
          return [
            {
              updateOne: {
                filter: { page, sectionKey: "founder-story" },
                update: {
                  $setOnInsert: {
                    page,
                    sectionKey: "founder-story",
                    title: String(data.title || "Founder story").slice(0, 240),
                    data,
                    published: data.enable !== false,
                    order: 0,
                  },
                },
                upsert: true,
              },
            },
          ];
        return Object.entries(data)
          .filter(
            ([key, value]) =>
              !excluded.has(key) && value && typeof value === "object",
          )
          .map(([sectionKey, sectionData], order) => ({
            updateOne: {
              filter: { page, sectionKey },
              update: {
                $setOnInsert: {
                  page,
                  sectionKey,
                  title: String(
                    sectionData.title ||
                      sectionData.label ||
                      sectionKey.replaceAll("_", " "),
                  ).slice(0, 240),
                  data: sectionData,
                  published: true,
                  order,
                },
              },
              upsert: true,
            },
          }));
      });
      operations.push({
        updateOne: {
          filter: { page: "smm", sectionKey: "plans" },
          update: {
            $setOnInsert: {
              page: "smm",
              sectionKey: "plans",
              title: smmPlans.title,
              data: smmPlans.data,
              published: true,
              order: 0,
            },
          },
          upsert: true,
        },
      });
      if (operations.length)
        await PageSection.bulkWrite(operations, { ordered: false });
    },
  );
  if (migratedPageSections)
    console.log(
      "Imported Home, About, Pricing, SMM plans, and Founder sections into the page section manager.",
    );

  const migratedSmmContent = await runOnce(
    "smm-content-sections-v1",
    async () => {
      await PageSection.bulkWrite(
        [
          {
            updateOne: {
              filter: { page: "smm", sectionKey: "pillars" },
              update: {
                $setOnInsert: {
                  page: "smm",
                  sectionKey: "pillars",
                  title: "Social media content pillars",
                  data: { pillars: smmContent.pillars },
                  published: true,
                  order: 1,
                },
              },
              upsert: true,
            },
          },
          {
            updateOne: {
              filter: { page: "smm", sectionKey: "faqs" },
              update: {
                $setOnInsert: {
                  page: "smm",
                  sectionKey: "faqs",
                  title: "Social media FAQs",
                  data: { faqs: smmContent.faqs },
                  published: true,
                  order: 2,
                },
              },
              upsert: true,
            },
          },
        ],
        { ordered: false },
      );
    },
  );
  if (migratedSmmContent)
    console.log("Imported SMM pillars and FAQs into page sections.");

  const migratedLegalContent = await runOnce(
    "legal-directory-section-v1",
    async () => {
      await PageSection.updateOne(
        { page: "legal", sectionKey: "directory" },
        {
          $setOnInsert: {
            page: "legal",
            sectionKey: "directory",
            title: "Legal services directory",
            data: legalContent,
            published: true,
            order: 0,
          },
        },
        { upsert: true },
      );
    },
  );
  if (migratedLegalContent)
    console.log("Imported legal directory into page sections.");
}
