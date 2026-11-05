import Link from "next/link";
import Script from "next/script";
import config from "@/config/config.json";
import menu from "@/config/menu.json";
import social from "@/config/social.json";
import theme from "@/config/theme.json";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { marked } from "marked";
import SiteHeader from "@/components/SiteHeader";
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

function Footer() {
  const socialIcons = {
    instagram: FaInstagram,
    youtube: FaYoutube,
  };
  const columns = [
    [menu.footer_col_1_title, menu.footer_primary],
    [menu.footer_col_2_title, menu.footer_resource],
    [menu.footer_col_3_title, menu.footer_legal],
  ];

  return (
    <footer className="relative overflow-hidden pt-16 pb-0 xl:pt-19">
      <div className="mx-auto w-full max-w-[1322px] px-4 pb-10 sm:px-8">
        <div className="flex flex-wrap gap-x-10 gap-y-10 lg:justify-between">
          <div className="text-text mb-10 max-w-95 text-lg lg:mb-20">
            <Link
              className="inline-block rounded-md bg-white px-2 py-1"
              href="/"
            >
              <img
                src={config.site.logo}
                alt={config.site.logo_text}
                width={190}
                height={56}
              />
            </Link>
            <p className="mt-6">{config.params.footer_tagline}</p>
            <p className="mt-5 max-w-xs text-base">
              203 Continental Tower, Sector 74, Industrial Area, Phase 8B,
              Mohali, Punjab 160055
            </p>
            <p className="mt-3 text-sm">
              Office hours: 9:00 AM–6:00 PM · Sunday off
            </p>
            <a
              className="text-primary mt-6 inline-block underline underline-offset-4"
              href={`mailto:${config.params.footer_email}`}
            >
              {config.params.footer_email}
            </a>
            <a
              className="text-primary mt-4 block underline-offset-4 hover:underline"
              href={`tel:${config.params.footer_phone}`}
            >
              {config.params.footer_phone}
            </a>
          </div>
          {columns.map(([title, links]) => (
            <div key={title}>
              <h3 className="text-text-dark mb-6 text-sm font-bold tracking-wider uppercase">
                {title}
              </h3>
              <ul className="space-y-5">
                {links?.map((link) => (
                  <li key={`${link.name}-${link.url}`}>
                    <Link
                      href={link.url}
                      className="text-text-light hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <hr className="h-px border-0 bg-linear-to-r from-transparent from-25% via-white/50 to-transparent to-75%" />
      <div className="mx-auto w-full max-w-[1322px] px-4 py-7 sm:px-8">
        <div className="flex w-full flex-col justify-between gap-y-6 lg:flex-row lg:items-center">
          <p
            className="text-text text-base"
            dangerouslySetInnerHTML={{
              __html: marked.parseInline(config.params.copyright),
            }}
          />
          <ul className="flex space-x-4 lg:ml-auto">
            {social.main.map((item) => {
              const Icon = socialIcons[item.name];
              return (
                <li key={item.name}>
                  <a
                    href={item.link}
                    aria-label={item.name}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="bg-dark/5 text-text-dark hover:bg-primary/15 flex size-11 items-center justify-center rounded-full text-lg transition-colors"
                  >
                    {Icon ? <Icon className="inline-block" /> : item.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div
        className="absolute bottom-0 left-1/2 -z-10 size-280 -translate-x-1/2 translate-y-1/2 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 30%, transparent) 0%, transparent 80%)",
        }}
      />
    </footer>
  );
}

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
        <Footer />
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
