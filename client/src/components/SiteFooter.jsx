import Link from "next/link";
import { marked } from "marked";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { getFooterSettings } from "@/lib/siteSettings";

const socialIcons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
};

const headingClass =
  "text-text-dark mb-5 text-sm font-bold tracking-wider uppercase";
const linkClass =
  "text-text hover:text-primary text-[15px] transition-colors duration-200";
const pillClass =
  "border-border bg-body text-text hover:border-primary hover:bg-primary hover:text-on-accent inline-block rounded-full border px-3 py-1 text-[13px] transition-colors duration-200";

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

export default async function SiteFooter({ config, menu, social, locations }) {
  const footer = await getFooterSettings();
  const footerNavigation = menu.footer_primary ?? [];
  const footerServices = menu.footer_resource ?? [];
  const footerBottomLinks = footer.legalLinks ?? [];
  const footerSocials = social.floating.filter((item) =>
    ["facebook", "instagram", "linkedin"].includes(item.name.toLowerCase()),
  );
  const phone = footer.phone || config.params.footer_phone;
  const email = footer.email || config.params.footer_email;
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
              {footer.tagline || config.params.footer_tagline}{" "}
              {footer.description}
            </p>
            <ul className="social-icons mt-6">
              {footerSocials.map((item) => {
                const platform = item.name.toLowerCase();
                const Icon = socialIcons[platform];
                return (
                  <li key={item.name}>
                    <a
                      href={item.link}
                      aria-label={item.name}
                      data-social={platform}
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
                  href={`https://wa.me/${phone.replace(/\D/g, "")}?text=Hi%2C%20I%20am%20interested%20in%20your%20services`}
                  aria-label="WhatsApp"
                  data-social="whatsapp"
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
                {footer.address}
              </li>
              <li>
                📞{" "}
                <a
                  className="hover:text-primary transition-colors"
                  href={`tel:${phone.replace(/\s/g, "")}`}
                >
                  {phone}
                </a>
              </li>
              <li>
                ✉️{" "}
                <a
                  className="hover:text-primary break-all transition-colors"
                  href={`mailto:${email}`}
                >
                  {email}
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
              <li className="text-sm">{footer.hours}</li>
            </ul>
            <a
              href={`https://wa.me/${phone.replace(/\D/g, "")}?text=Hi%2C%20I%20am%20interested%20in%20your%20services`}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="social-brand-link mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:brightness-110"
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
            <LocationPills items={locations.domestic} />
          </div>

          <div>
            <h4 className={headingClass}>
              Our Services Are Available In International Locations
            </h4>
            <LocationPills items={locations.international} prefix="🌐 " />
          </div>

          <Link
            href="/locations"
            className="border-primary/30 bg-primary/5 text-primary hover:bg-primary inline-flex flex-wrap items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:text-on-accent"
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
