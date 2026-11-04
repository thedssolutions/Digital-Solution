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

The contact form and booking integrations require the relevant server environment variables before they can send submissions.
