# DS Solution Website

A responsive DS Solution agency website built with Next.js, React and Tailwind CSS v4.

## Getting started

1. Install Node.js and npm.
2. Run `npm install`.
3. Run `npm run dev` to start the local site.
4. Run `npm run build` to create a production build.
5. Run `npm start` to serve the production build. Vercel can deploy the Next.js app directly from this directory.

## Brand and theme

- Site content and contact details: `src/content`
- Navigation and global metadata: `src/config`
- Theme colors and fonts: `src/config/theme.json`
- The supplied logo is stored at `public/images/ds-solution-logo.png`.
- Light/dark theme selection is available in the header and remembered in the browser.
- The Next.js App Router lives in `app`; content remains in `src/content`.
- Add the contact and Stripe environment variables from `.env.example` in Vercel Project Settings.

The contact form sends each submission to the admin inbox configured by `CONTACT_NOTIFICATION_EMAIL` (defaults to `info@thedssolution.com`) through the Resend API. Set `RESEND_API_KEY`, authenticate the sending domain in Resend, and set `CONTACT_NOTIFICATION_FROM` to a sender address on that verified domain. For Vercel, add these environment variables to the Production environment and redeploy. The contact form does not require GoHighLevel credentials.

Booking and other integrations may require their own server environment variables.

## Services API

The services directory reads `GET /api/services`. By default, this endpoint serves the bundled service list from `src/lib/websiteContent.js`, so the site works before a backend exists. When the backend is ready, set `SERVICES_API_URL` in the server environment (for example, Vercel Project Settings) to its GET endpoint. Add `SERVICES_API_TOKEN` if it requires a bearer token. The proxy accepts either a JSON array or `{ "services": [...] }` / `{ "data": [...] }`.

Each service should include `slug`, `title`, `summary`, `category`, `icon`, and `capabilities` (an array of strings). An optional `price` string is displayed on the card; cards without one show “Custom quote.” The `slug` is used by the service detail URL. If the backend is unavailable or returns an invalid response, the site falls back to the bundled content. The endpoint is also available at `/api/services` for direct access.

## Industries directory

The searchable, filterable industries directory is backed by `src/lib/industries.js` and includes 89 sample sectors. Every sector has a generated `/industries/marketing-for-...` detail route with a sample growth playbook. The detail template labels the sample copy clearly so it can be replaced with verified industry data before launch.
