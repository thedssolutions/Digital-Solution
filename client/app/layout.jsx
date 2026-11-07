import Script from "next/script";
import { Suspense } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingSocials from "@/components/FloatingSocials";
import ChatWidget from "@/components/ChatWidget";
import InstagramReels from "@/components/InstagramReels";
import {
  getDarkThemeCss,
  getLocations,
  getSiteSettings,
  getThemeVariables,
} from "@/lib/siteSettings";
import "@/styles/main.css";

export async function generateMetadata() {
  const { config } = await getSiteSettings();
  return {
    metadataBase: new URL(config.site.base_url),
    title: {
      default: "Digital Marketing & Web Development Mohali",
      template: "%s | Digital Marketing & Web Development Mohali",
    },
    description: config.metadata.meta_description,
    authors: [{ name: config.metadata.meta_author }],
    icons: { icon: "/Dssolution-logo.png" },
    openGraph: {
      type: "website",
      images: [config.metadata.meta_image],
    },
    twitter: {
      card: "summary_large_image",
      images: [config.metadata.meta_image],
    },
  };
}

export default async function RootLayout({ children }) {
  const { config, theme, menu, social, locations } = await getSiteSettings();
  const formattedLocations = getLocations(locations);
  const fontFamilies = Object.entries(theme.fonts.font_family)
    .filter(([key]) => !key.endsWith("_type"))
    .map(([, value]) => value);
  const googleFont = fontFamilies
    .map((font) => font.replace(/ /g, "+"))
    .join("&family=");

  return (
    <html lang="en" suppressHydrationWarning style={getThemeVariables(theme)}>
      <head>
        <style>{getDarkThemeCss(theme)}</style>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href={`https://fonts.googleapis.com/css2?family=${googleFont}&display=swap`}
          rel="stylesheet"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/gsap.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/ScrollTrigger.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://unpkg.com/lenis@1.3.17/dist/lenis.min.js"
          strategy="afterInteractive"
        />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(() => { const saved = localStorage.getItem("ds-theme"); const theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); document.documentElement.classList.toggle("dark", theme === "dark"); document.documentElement.dataset.theme = theme; })();',
          }}
        />
        <SiteHeader config={config} menu={menu} />
        <main
          id="main-content"
          className="overflow-x-hidden md:overflow-x-auto"
        >
          {children}
        </main>
        <Suspense fallback={null}>
          <InstagramReels />
        </Suspense>
        <SiteFooter
          config={config}
          menu={menu}
          social={social}
          locations={formattedLocations}
        />
        <FloatingSocials config={config} social={social} />
        <ChatWidget />
        <Script src="/scripts/main.js" strategy="afterInteractive" />
        <Script
          src="/scripts/animations.js"
          strategy="lazyOnload"
          type="module"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
