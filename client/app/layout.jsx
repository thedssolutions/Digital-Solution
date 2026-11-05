import Script from "next/script";
import config from "@/config/config.json";
import theme from "@/config/theme.json";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingSocials from "@/components/FloatingSocials";
import ChatWidget from "@/components/ChatWidget";
import InstagramReels from "@/components/InstagramReels";
import "@/styles/main.css";

const fontFamilies = Object.entries(theme.fonts.font_family)
  .filter(([key]) => !key.endsWith("_type"))
  .map(([, value]) => value);

export const metadata = {
  metadataBase: new URL(config.site.base_url),
  title: {
    default: config.site.title,
    template: `%s | ${config.site.title}`,
  },
  description: config.metadata.meta_description,
  authors: [{ name: config.metadata.meta_author }],
  icons: { icon: config.site.favicon },
  openGraph: {
    type: "website",
    images: [config.metadata.meta_image],
  },
  twitter: {
    card: "summary_large_image",
    images: [config.metadata.meta_image],
  },
};

export default function RootLayout({ children }) {
  const googleFont = fontFamilies
    .map((font) => font.replace(/ /g, "+"))
    .join("&family=");

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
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
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/ScrollTrigger.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://unpkg.com/lenis@1.3.17/dist/lenis.min.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(() => { const saved = localStorage.getItem("ds-theme"); const theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); document.documentElement.classList.toggle("dark", theme === "dark"); document.documentElement.dataset.theme = theme; })();',
          }}
        />
        <SiteHeader />
        <main
          id="main-content"
          className="overflow-x-hidden md:overflow-x-auto"
        >
          {children}
        </main>
        <InstagramReels />
        <SiteFooter />
        <FloatingSocials />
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
