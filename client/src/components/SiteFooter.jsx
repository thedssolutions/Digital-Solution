import Link from "next/link";
import { marked } from "marked";
import { FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import config from "@/config/config.json";
import social from "@/config/social.json";
import {
  domesticLocations,
  footerBottomLinks,
  footerNavigation,
  footerServices,
  internationalLocations,
} from "@/lib/footerData";

const socialIcons = {
  instagram: FaInstagram,
  youtube: FaYoutube,
};

const WHATSAPP_URL =
  "https://wa.me/918872150361?text=Hi%2C%20I%20am%20interested%20in%20your%20services";

const headingClass =
  "text-text-dark mb-5 text-sm font-bold tracking-wider uppercase";
const linkClass =
  "text-text hover:text-primary text-[15px] transition-colors duration-200";
const pillClass =
  "border-border bg-body text-text hover:border-primary hover:bg-primary hover:text-white inline-block rounded-full border px-3 py-1 text-[13px] transition-colors duration-200";

function LinkList({ links }) {
  return (
    <ul className="space-y-3">
      {links.map((link) => (
        <li key={`${link.name}-${link.url}`}>
          <Link href={link.url} className={linkClass}>
            {link.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function LocationPills({ items, prefix = "" }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((location) => (
        <Link
          key={location.slug}
          href={`/digital-marketing/${location.slug}`}
          className={pillClass}
        >
          {prefix}
          {location.name}
        </Link>
      ))}
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="border-border bg-light relative overflow-hidden border-t">
      {/* soft brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-0 size-[560px] -translate-x-1/2 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 18%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 container pt-16 pb-10">
        {/* ── Top grid: brand / navigation / services / contact ── */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              className="inline-flex items-center gap-3 rounded-md bg-white px-2 py-1"
              href="/"
            >
              <img
                src={config.site.logo}
                alt={config.site.logo_text}
                width={190}
                height={56}
              />
            </Link>
            <p className="text-text mt-5 max-w-sm text-[15px] leading-relaxed">
              {config.params.footer_tagline} Founder-led digital marketing
              agency serving 89+ industries — SEO, Google &amp; Meta ads, social
              media, web design and graphic design.
            </p>
            <ul className="social-icons mt-6">
              {social.main.map((item) => {
                const Icon = socialIcons[item.name];
                return (
                  <li key={item.name}>
                    <a
                      href={item.link}
                      aria-label={item.name}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                    >
                      {Icon ? <Icon className="inline-block" /> : item.name}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={WHATSAPP_URL}
                  aria-label="WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  <FaWhatsapp className="inline-block" />
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className={headingClass}>Navigation</h4>
            <LinkList links={footerNavigation} />
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className={headingClass}>Services</h4>
            <LinkList links={footerServices} />
          </div>

          {/* Direct contact */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h4 className={headingClass}>Direct Contact</h4>
            <ul className="text-text space-y-3 text-[15px]">
              <li>
                📍 <strong className="text-text-dark">Primary Office:</strong>{" "}
                203 Continental Tower, Sector 74, Industrial Area, Phase 8B,
                Mohali, Punjab 160055
              </li>
              <li>
                📞{" "}
                <a
                  className="hover:text-primary transition-colors"
                  href={`tel:${config.params.footer_phone.replace(/\s/g, "")}`}
                >
                  {config.params.footer_phone}
                </a>
              </li>
              <li>
                ✉️{" "}
                <a
                  className="hover:text-primary break-all transition-colors"
                  href={`mailto:${config.params.footer_email}`}
                >
                  {config.params.footer_email}
                </a>
              </li>
              <li>
                💳{" "}
                <Link
                  className="hover:text-primary transition-colors"
                  href="/payment"
                >
                  Pay Online / Invoicing Details →
                </Link>
              </li>
              <li className="text-sm">
                Mon – Sat: 9:00 AM – 6:00 PM IST · Sunday off
              </li>
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
            >
              <FaWhatsapp className="size-4" /> Chat on WhatsApp →
            </a>
          </div>
        </div>

        {/* ── Locations ── */}
        <div className="border-border mt-14 space-y-10 border-t pt-10">
          <div>
            <h4 className={headingClass}>
              Our Services Are Available In Domestic Locations
            </h4>
            <LocationPills items={domesticLocations} />
          </div>

          <div>
            <h4 className={headingClass}>
              Our Services Are Available In International Locations
            </h4>
            <LocationPills items={internationalLocations} prefix="🌐 " />
          </div>

          <Link
            href="/locations"
            className="border-primary/30 bg-primary/5 text-primary hover:bg-primary inline-flex flex-wrap items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:text-white"
          >
            📍 View Complete 500+ Domestic &amp; International Locations
            Directory (Tier 2, Tier 3 &amp; Tier 4 Coverage) ➔
          </Link>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-border relative z-10 border-t">
        <div className="container flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <p
            className="text-text text-sm"
            dangerouslySetInnerHTML={{
              __html: marked.parseInline(config.params.copyright),
            }}
          />
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerBottomLinks.map((link) => (
              <li key={`${link.name}-${link.url}`}>
                <Link
                  href={link.url}
                  className="text-text hover:text-primary text-sm transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
