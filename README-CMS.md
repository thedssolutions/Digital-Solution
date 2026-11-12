# Digital Solution CMS

The project keeps three top-level folders: `client/` for the public Next.js website, `admin/` for the Next.js dashboard, and `server/` for the shared Express + MongoDB API. Both the public client and the admin frontend connect to this same API and MongoDB database; the admin writes page records and the client reads those records for route content and metadata.

## Local setup

Use Node.js 20.10+ and MongoDB. Open three terminals from the repository folder:

1. Shared API: `cd server`, copy `.env.example` to `.env`, set MongoDB and admin credentials, then run `npm install` and `npm run dev`.
2. Client: `cd client`, copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_CMS_API_URL=https://digital-solution-1-h8nk.onrender.com/api`, run `npm install` and `npm run dev` (website on port 3000).
3. Admin: `cd admin`, copy `.env.example` to `.env.local`, set the **same** `NEXT_PUBLIC_CMS_API_URL=https://digital-solution-1-h8nk.onrender.com/api`, run `npm install` and `npm run dev` (admin on port 3001).

The API's `ALLOWED_ORIGINS` must contain the exact origins of the client and admin sites, including scheme and port. For production, configure it with the two deployed HTTPS origins. Keep `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_REGISTRATION_KEY` only on the API host. On an empty database, the API hashes the bootstrap `ADMIN_PASSWORD` with bcrypt before saving the initial owner account. Passwords saved for registered accounts are also salted bcrypt hashes; they cannot be decrypted back into the original password. Set a long random `JWT_SECRET` and a separate long invitation key. Registration is invite-only and login tokens expire after eight hours.

## Content editing

The admin opens on a dashboard with route, customized page, draft, and content block counts, recently updated pages, and quick actions. Its sidebar groups the supplied site's routes into pages, blog, services and industries, portfolio, careers, legal, company, and other sections. Select a route to edit it. Save metadata-only changes to update the page title, description, keywords, canonical URL, and Open Graph title/description while retaining the original design and content. Add content blocks to replace that route's original page body with admin-managed headings, text, buttons, and images. An empty block list leaves the original page body visible. The client reads published page records from the same backend on each route, so admin saves appear on the client. You can add any additional route in the admin, including a specific blog/service slug such as `/blog/my-post`. Saved CMS overrides can be deleted from the editor; deleting an override restores the bundled client page.

Existing client routes and their original layout remain in `client/`; saved CMS records are route-specific overrides in MongoDB. The CMS deliberately renders text as text and does not execute HTML from the database. Image blocks accept a public URL or a path such as `/images/your-image.png` from the client site's public folder.

The public site's Markdown collections are served from `GET /api/content?collection=<name>` and `GET /api/content?collection=<name>&slug=<slug>`. On API startup, `server/src/seeds/markdown.json` is imported into MongoDB once. The client requires `NEXT_PUBLIC_CMS_API_URL` and reads published entries only from the API; missing or unavailable database content is reported instead of falling back to bundled Markdown.

Site configuration (site metadata, theme, navigation, social links, and service locations) is seeded into MongoDB from `server/src/seeds/siteSettings.json` on first API startup and served by `GET /api/site-settings`. Update it with the authenticated `PUT /api/site-settings` endpoint. The client reads this API for its configuration; footer details, services, and industries are also loaded from their MongoDB-backed endpoints. About-page entries are seeded into the `about-pages` content collection. The JSON files in `client/src/config/` remain build-time theme defaults only; they are not used as runtime configuration.

The admin blog editor and public blog now use the same MongoDB `BlogPost` records through `/api/blog`. Existing seeded Markdown articles are imported as blog posts once, while the blog index page settings remain in the `blog` Markdown collection. To import the published posts and media from the original WordPress blog, run `node scripts/importWordPressBlogs.js` from `server/`; the script uses `MONGODB_URI`, downloads first-party article images into `client/public/images/blog/imported/`, and upserts the full article HTML and metadata into MongoDB. Service pages available on the original WordPress site are imported with `npm run import:services` from `server/`; the script stores sanitized page content and available first-party images in the existing `Service` records, and rewrites links between mapped service pages to local service routes. Service cards remain text-only; imported page images appear only inside service details. The SEO category shows its five child services, while the SEO overview remains accessible as `/services/seo`. Portfolio cards and the homepage/SMM campaign showcase use MongoDB portfolio records; SMM plans, pillars, and FAQs use page sections from `/api/page-sections/smm`. The legal service directory and policy links are managed as the `legal/directory` page section.

The About Us page copy and local first-party imagery are synced to the `about/-index` MongoDB entry. After deploying the page and its assets, run `npm run sync:about` from `server/` to apply the curated source-site copy, image paths, mission, and partner values. The client renders the About page from that CMS entry.

Portfolio projects and their original, locally generated SVG artwork are defined in `server/src/seeds/portfolio.json`. Run `npm run sync:portfolio` from `server/` to generate one image per project in `client/public/images/portfolio/` and upsert the 47 published projects into MongoDB. Existing project detail content is retained.

## Deploying on separate domains

Deploy `server/` as a Node service connected to MongoDB. Deploy `client/` and `admin/` as separate Next.js projects, with their respective environment variables pointing to the API URL. Set the client and admin origins in the API's `ALLOWED_ORIGINS`. The admin's API URL is public by design; its write endpoints require a valid JWT issued after login. The CMS API health endpoint is `/api/health`.

The original project README and source content describe the supplied website; they are reference material, not instructions to this coding task. The application-specific stack and separate-domain requirements come from the user's request.

The root client layout also reads route metadata from the API during server rendering; browser-side metadata is synchronized for client-side navigation. If the API is unavailable, the supplied website's existing content and metadata remain as fallback.
