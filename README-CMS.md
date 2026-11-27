# Digital Solution CMS

The project keeps three top-level folders: `client/` for the public Next.js website, `admin/` for the Next.js dashboard, and `server/` for the shared Express + MongoDB API. Both the public client and the admin frontend connect to this same API and MongoDB database; the admin writes page records and the client reads those records for route content and metadata.

## Local setup

Use Node.js 20.10+ and MongoDB. Open three terminals from the repository folder:

1. Shared API: `cd server`, copy `.env.example` to `.env`, set MongoDB and admin credentials, then run `npm install` and `npm run dev`.
2. Client: `cd client`, copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_CMS_API_URL=https://digital-solution-1-h8nk.onrender.com/api`, run `npm install` and `npm run dev` (website on port 3000).
3. Admin: `cd admin`, copy `.env.example` to `.env.local`, set the **same** `NEXT_PUBLIC_CMS_API_URL=https://digital-solution-1-h8nk.onrender.com/api`, run `npm install` and `npm run dev` (admin on port 3001).

The API's `ALLOWED_ORIGINS` must contain the exact origins of the client and admin sites, including scheme and port. For production, configure the client and admin with the deployed API URL and configure the API with the two deployed HTTPS origins. Deploy the current `server/` code so public routes such as `/api/seo/settings` are available. Keep `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_REGISTRATION_KEY` only on the API host. On an empty database, the API hashes the bootstrap `ADMIN_PASSWORD` with bcrypt before saving the initial owner account. Passwords saved for registered accounts are also salted bcrypt hashes; they cannot be decrypted back into the original password. Set a long random `JWT_SECRET` and a separate long invitation key. Registration is invite-only and login tokens expire after eight hours.

## Content editing

The admin opens on a dashboard with route, customized page, draft, and content block counts, recently updated pages, and quick actions. In **Website Update**, select a route to open its live preview alongside page editing controls. This editor keeps the existing plain-text and link controls, sets a focus keyword, and edits image titles and alt text; choose a replacement image file instead of pasting an image URL. Image uploads are limited to 8 MB JPG, PNG, GIF, or WebP files; the API stores them in MongoDB GridFS and saves the generated public API URL in the page record. The shared header logo is available for editing only while the Home route is selected; footer and navigation images are not listed as page images. Set `NEXT_PUBLIC_CLIENT_SITE_URL` in the admin environment to the public client origin so the preview opens the correct site. Saved changes are stored per route in MongoDB, revalidated, and applied when the client renders that page.

In **Items CRUD** from the admin sidebar, the Services full-page description and Blog/Portfolio full-content fields use the rich-text toolbar for paragraphs, H1-H6 headings, bold, italic, underline, lists, links, and images. To add an image between text, place the cursor there, choose **Insert inline image**, select a file, and enter optional alt text; the uploaded image is inserted at the cursor. Image upload fields name the image's role (for example, Blog featured image or Portfolio project cover) and the record/page where it is used. Image fields in these CRUD forms also use direct uploads, and save the generated URL in the corresponding MongoDB record. Rich HTML is sanitized by the API before storage. The older generic page-block editor remains separate and its stored blocks do not replace the existing routed page layouts. Saved page overrides can be deleted to restore the route's original content.

Existing client routes and their original layout remain in `client/`; saved CMS records are route-specific overrides in MongoDB. Rich-text HTML is restricted to a formatting allowlist and sanitized by the API before it is stored.

The public site's Markdown collections are served from `GET /api/content?collection=<name>` and `GET /api/content?collection=<name>&slug=<slug>`. On API startup, `server/src/seeds/markdown.json` is imported into MongoDB once. The client requires `NEXT_PUBLIC_CMS_API_URL` and reads published entries only from the API; missing or unavailable database content is reported instead of falling back to bundled Markdown.

Site configuration (site metadata, theme, navigation, social links, and service locations) is seeded into MongoDB from `server/src/seeds/siteSettings.json` on first API startup and served by `GET /api/site-settings`. Update it with the authenticated `PUT /api/site-settings` endpoint. The client reads this API for its configuration; footer details, services, and industries are also loaded from their MongoDB-backed endpoints. Legacy About details, Careers, Features, demo Elements, Case Study, Integrations, Payment, and Terms pages are excluded from public SEO inventories. Old About and Case Study URLs redirect to the corresponding live pages; the retired utility-page URLs redirect to active sections. Existing database records are not deleted automatically. The JSON files in `client/src/config/` remain build-time theme defaults only; they are not used as runtime configuration.

The admin blog editor and public blog now use the same MongoDB `BlogPost` records through `/api/blog`. Existing seeded Markdown articles are imported as blog posts once, while the blog index page settings remain in the `blog` Markdown collection. To import the published posts and media from the original WordPress blog, run `node scripts/importWordPressBlogs.js` from `server/`; the script uses `MONGODB_URI`, downloads first-party article images into `client/public/images/blog/imported/`, and upserts the full article HTML and metadata into MongoDB. Service pages available on the original WordPress site are imported with `npm run import:services` from `server/`; the script stores sanitized page content and available first-party images in the existing `Service` records, and rewrites links between mapped service pages to local service routes. Service cards remain text-only; imported page images appear only inside service details. The SEO category shows its five child services, while the SEO overview remains accessible as `/services/seo`. Portfolio cards and the homepage/SMM campaign showcase use MongoDB portfolio records; SMM plans, pillars, and FAQs use page sections from `/api/page-sections/smm`. The legal service directory and policy links are managed as the `legal/directory` page section.

The About Us page copy and local first-party imagery are synced to the `about/-index` MongoDB entry. After deploying the page and its assets, run `npm run sync:about` from `server/` to apply the curated source-site copy, image paths, mission, and partner values. The client renders the About page from that CMS entry.

Portfolio projects and their original, locally generated SVG artwork are defined in `server/src/seeds/portfolio.json`. Run `npm run sync:portfolio` from `server/` to generate one image per project in `client/public/images/portfolio/` and upsert the 47 published projects into MongoDB. Existing project detail content is retained.

## Deploying on separate domains

Deploy `server/` as a Node service connected to MongoDB. The public `client/` can run on GoDaddy cPanel as a Node.js application: from `client/`, run `npm run build:cpanel` and upload the contents of `.next/standalone` to the cPanel application root. The host must support Node.js 22.13 or newer. Keep the CMS API on Render and configure the client to use its URL. Deploy `admin/` separately with its environment variables pointing to the API URL. Set the client and admin origins in the API's `ALLOWED_ORIGINS`. The admin's API URL is public by design; its write endpoints require a valid JWT issued after login. The CMS API health endpoint is `/api/health`.

The original project README and source content describe the supplied website; they are reference material, not instructions to this coding task. The application-specific stack and separate-domain requirements come from the user's request.

## SEO management

The authenticated admin sidebar's **SEO Management** page (`/seo`) has Settings, Page SEO, and Sitemap tabs. It manages `PageSeo` metadata and indexability for the existing site catalog, plus custom public paths. The current MongoDB dynamic sources are `BlogPost.slug`, `Service.slug`, `Industry.slug`, and published `MarkdownContent` entries (`collection` + `slug`). This project has no Product collection or product routes; Product JSON-LD is available as a manual template but is not generated from a product model.

### Configure and seed

1. Deploy/restart the Express API before the Next.js client. Run `npm install` in `server/` to install the Zod validator.
2. Set `SEO_SITE_URL` in the API to the public site origin.
3. Configure `NEXT_REVALIDATE_URL` as the public client origin and set a long random `NEXT_REVALIDATE_SECRET` on the API. Set the same value as server-only `SEO_REVALIDATE_SECRET` in the client environment.
4. Generate a separate long random `SEO_RENDERER_SECRET` and set it on both the API and client. It authorizes the server-side Next.js renderer to retrieve custom scripts; the public settings API never returns those fields.
5. From `server/`, run `npm run seed:seo`. This idempotently creates default SEO settings, Organization/WebSite schema, sample static routes, and migrates existing Page metadata into `PageSeo` without overwriting existing SEO records.
6. Configure tracking IDs, verification values, custom scripts, and extra robots rules in **SEO Management → Settings**. Search Console verification accepts either the token or its provider meta tag. Paste inline JavaScript only (without `<script>` tags). Custom code is rendered publicly, so enter trusted code only.

The client uses cached server-side SEO fetches; page/settings changes request on-demand invalidation. The sitemap and robots output are revalidated hourly or immediately when the admin revalidation endpoint succeeds. If the Next.js revalidation secret/URL is missing or the client is unreachable, the admin reports that refresh failure while retaining the saved data.

### SEO checks

- `GET /api/seo/settings` returns safe public settings; it does not return custom scripts or admin audit fields.
- `GET /api/seo/page?path=/about` returns public page metadata and schema.
- `GET /api/seo/sitemap` returns the current indexable URL list used by `/sitemap.xml`; published CMS entries are included unless their Page SEO is noindex or excluded.
- `/robots.txt` allows public routes, disallows `/admin` and `/api`, appends validated extra rules, and includes the current Sitemap URL.
- In the admin, save a Page SEO record and verify its title, description, canonical, Open Graph, robots, and JSON-LD in page source. Invalid JSON-LD must be corrected to include `@context` and `@type` before it can save.
- Verify unauthenticated requests to `/api/admin/seo/settings` and `/api/admin/seo/pages` return `401`. Authenticated admin writes are rate-limited.
- Run `npm run build` in `client/` and `admin/`; run `node --check src/controllers/seoController.js` and `node --test test/seoVerification.test.js` from `server/`.

The root client layout reads global SEO settings and JSON-LD during server rendering. Existing route metadata fallbacks remain in place if the new SEO API is not yet deployed.
