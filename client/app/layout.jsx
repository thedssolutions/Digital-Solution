import Script from "next/script";
import { Suspense } from "react";
import { Inter_Tight, Urbanist } from "next/font/google";
import AsyncFontStylesheet from "@/components/AsyncFontStylesheet";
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

// Brand fonts are self-hosted through next/font instead of the Google Fonts
// stylesheet. This removes a render-blocking third-party request from the
// critical path and gives Next.js metric-matched fallbacks so text does not
// shift while the web font loads.
const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-urbanist",
});

const selfHostedFonts = {
  "Inter Tight": { font: interTight, cssVar: "--font-inter-tight" },
  Urbanist: { font: urbanist, cssVar: "--font-urbanist" },
};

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

  const fontFamily = theme.fonts?.font_family ?? {};
  const fontVariables = {};
  const fontClassNames = new Set();
  const remainingGoogleFamilies = [];
  for (const [name, value] of Object.entries(fontFamily)) {
    if (name.endsWith("_type")) continue;
    const family = value.replace(/\+/g, " ").replace(/:[^:]+/g, "").trim();
    const local = selfHostedFonts[family];
    const fallback = fontFamily[`${name}_type`] || "sans-serif";
    if (local) {
      fontVariables[`--font-${name.replace(/_/g, "-")}`] =
        `var(${local.cssVar}), ${fallback}`;
      fontClassNames.add(local.font.variable);
    } else {
      remainingGoogleFamilies.push(value);
    }
  }
  const googleFontUrl = remainingGoogleFamilies.length
    ? `https://fonts.googleapis.com/css2?family=${remainingGoogleFamilies.join("&family=")}&display=swap`
    : null;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={[...fontClassNames].join(" ")}
      style={{ ...getThemeVariables(theme), ...fontVariables }}
    >
      <head>
        <style>{getDarkThemeCss(theme)}</style>
        {googleFontUrl && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link
              rel="preconnect"
              href="https://fonts.gstatic.com"
              crossOrigin="anonymous"
            />
            <AsyncFontStylesheet href={googleFontUrl} />
          </>
        )}
        <Script
          src="https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/gsap.min.js"
          strategy="lazyOnload"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/ScrollTrigger.min.js"
          strategy="lazyOnload"
        />
        <Script
          src="https://unpkg.com/lenis@1.3.17/dist/lenis.min.js"
          strategy="lazyOnload"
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
