/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  async rewrites() {
    return [
      { source: "/seo-services", destination: "/services/seo" },
      { source: "/seo-services/:slug", destination: "/services/:slug" },
      {
        source: "/social-media-management",
        destination: "/services/social-media-marketing",
      },
      { source: "/ppc-services", destination: "/services/google-ads" },
      {
        source: "/ppc-services/google-search-ads",
        destination: "/services/google-ads",
      },
      { source: "/paid-social-ads", destination: "/services/meta-ads" },
      {
        source: "/paid-social-ads/meta-ads",
        destination: "/services/meta-ads",
      },
      { source: "/creatives", destination: "/services/graphic-design" },
      {
        source: "/creatives/graphic-design-services",
        destination: "/services/graphic-design",
      },
      {
        source: "/creatives/branding-services",
        destination: "/services/brand-identity-design",
      },
      {
        source: "/website-and-ui-ux-design",
        destination: "/services/web-development",
      },
      {
        source: "/website-and-ui-ux-design/website-designing-services",
        destination: "/services/web-development",
      },
      {
        source: "/website-and-ui-ux-design/ui-ux-design",
        destination: "/services/web-development",
      },
      { source: "/app-development", destination: "/services/web-development" },
      {
        source: "/influencer-marketing",
        destination: "/services/influencer-marketing",
      },
    ];
  },
};

export default nextConfig;
