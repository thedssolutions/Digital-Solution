"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import config from "@/config/config.json";
import menu from "@/config/menu.json";

function isActive(url, pathname) {
  if (url === "/") return pathname === "/";
  return pathname === url || pathname.startsWith(`${url}/`);
}

function isCurrent(url, pathname) {
  return pathname === url || pathname === `${url}/`;
}

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      className="border-border bg-light/85 text-text-dark hover:bg-primary/15 grid size-[42px] place-items-center rounded-full border transition hover:scale-105 hover:rotate-[-12deg]"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      {isDark ? (
        <svg
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      ) : (
        <svg
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
        </svg>
      )}
    </button>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function toggleTheme() {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("ds-theme", dark ? "dark" : "light");
    setIsDark(dark);
  }

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [isMenuOpen]);

  return (
    <header
      data-site-header
      className={`[&_a:focus-visible]:outline-secondary [&_button:focus-visible]:outline-secondary left-0 z-50 w-full transition-all duration-500 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-[3px] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-[3px] ${config.settings.sticky_header ? "fixed top-0" : ""} ${isScrolled ? "bg-[#0a1020]/80 py-2 shadow-lg backdrop-blur-md dark:bg-[#0a1020]/90" : "py-5"}`}
      data-menu-open={isMenuOpen}
    >
      <nav
        className="relative z-30 mx-auto flex w-full max-w-[1322px] flex-wrap items-center justify-between px-4 sm:px-8"
        aria-label="Primary"
      >
        <div className="order-0 shrink-0">
          <Link
            className="text-text-dark inline-flex rounded-lg bg-white/90 px-3 py-1.5 text-xl font-semibold shadow-sm backdrop-blur-sm transition-all hover:bg-white"
            href="/"
            aria-label={config.site.logo_text}
          >
            <img
              src={config.site.logo}
              width={config.site.logo_width}
              height={config.site.logo_height}
              alt={config.site.logo_text}
              className="h-9 w-auto object-contain"
            />
          </Link>
        </div>

        <ul className="bg-light/90 lg:bg-dark/30 order-3 hidden w-full flex-col rounded-2xl px-6 py-6 text-center backdrop-blur-lg lg:order-1 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-x-0 lg:rounded-full lg:px-1 lg:py-0 lg:text-left">
          {menu.main.map((item) => {
            const active = item.children?.some((child) =>
              isActive(child.url, pathname),
            )
              ? true
              : isActive(item.url, pathname);

            return (
              <li
                className={`${item.children?.length ? "group relative mr-0" : ""}`}
                key={item.name}
              >
                <Link
                  className={`group/nav-link hover:text-primary relative block cursor-pointer px-3 py-3 font-normal whitespace-nowrap text-[#fff] transition lg:px-2 ${active ? "text-primary font-bold" : ""} after:bg-primary after:absolute after:bottom-1 after:left-2 after:h-0.5 after:w-0 after:origin-left after:transition-all after:duration-300 hover:after:w-[calc(100%-16px)] ${active ? "after:w-[calc(100%-16px)]" : ""}`}
                  href={item.url}
                  aria-current={
                    isCurrent(item.url, pathname) ? "page" : undefined
                  }
                >
                  {item.name}
                  {item.children?.length > 0 && (
                    <svg
                      className="ml-1 inline-block h-4 w-4 fill-current"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  )}
                </Link>
                {item.children?.length > 0 && (
                  <ul
                    className={`bg-body invisible absolute top-full left-0 z-50 min-w-45 rounded-xl p-4 opacity-0 shadow-xl transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${item.name === "Services" ? "grid max-h-[75vh] w-[min(90vw,42rem)] grid-cols-2 gap-x-4 overflow-y-auto" : "min-w-55"}`}
                  >
                    {item.children.map((child) => (
                      <li className="mb-2 last:mb-0" key={child.url}>
                        <Link
                          href={child.url}
                          className={`text-text-dark hover:bg-primary/10 hover:text-primary block rounded-md px-3 py-2 text-sm font-medium transition-all ${isActive(child.url, pathname) ? "bg-primary/10 text-primary font-bold" : ""}`}
                          aria-current={
                            isCurrent(child.url, pathname) ? "page" : undefined
                          }
                        >
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        <div className="order-1 ml-auto flex items-center gap-3 lg:order-2 lg:ml-0">
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
          {config.navigation_button.enable && (
            <Link
              className="from-primary-light to-primary hidden rounded-full bg-gradient-to-b px-5 py-2 text-sm font-medium text-[#fff] transition hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125 sm:inline-block"
              href={config.navigation_button.link}
            >
              {config.navigation_button.label}
            </Link>
          )}
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="border-border bg-light/70 text-text-dark hover:border-primary hover:text-primary order-2 ml-2 grid size-11 place-items-center rounded-xl border transition-colors lg:hidden"
          aria-label="Open navigation menu"
          aria-controls="mobile-nav-drawer"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(true)}
        >
          <svg
            className="size-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </nav>

      <button
        type="button"
        tabIndex={isMenuOpen ? 0 : -1}
        aria-label="Close navigation menu"
        className={`bg-dark/60 fixed inset-0 z-[60] backdrop-blur-sm transition-opacity duration-300 lg:hidden ${isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setIsMenuOpen(false)}
      />
      <aside
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`border-border bg-light text-text fixed inset-y-0 right-0 z-[61] flex h-dvh max-h-screen w-[min(92vw,28rem)] flex-col overflow-hidden border-l shadow-2xl transition-transform duration-300 lg:hidden ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="border-border flex items-center justify-between border-b px-4 py-4">
          <Link
            className="inline-flex rounded-md bg-white px-2 py-1"
            href="/"
            aria-label={config.site.logo_text}
          >
            <img
              src={config.site.logo}
              width={config.site.logo_width}
              height={config.site.logo_height}
              alt={config.site.logo_text}
              className="max-h-10 w-auto"
            />
          </Link>
          <div className="flex items-center gap-2">
            {config.navigation_button.enable && (
              <Link
                className="from-primary-light to-primary rounded-full bg-gradient-to-b px-4 py-2 text-xs font-medium text-[#fff] transition hover:shadow-[0_0_20px_var(--color-primary-light)] hover:brightness-125"
                href={config.navigation_button.link}
              >
                {config.navigation_button.label}
              </Link>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              className="border-border bg-primary/5 text-text-dark hover:border-primary hover:bg-primary grid size-9 place-items-center rounded-full border transition-colors hover:text-[#fff]"
              aria-label="Close navigation menu"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <nav
          className="[&::-webkit-scrollbar-thumb]:bg-border flex-1 [scrollbar-width:thin] [scrollbar-color:var(--ds-border)_transparent] overflow-y-auto px-6 py-4 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full"
          aria-label="Main"
        >
          <ul className="space-y-1">
            {menu.main.map((item) => (
              <li className="border-border/70 border-b py-2" key={item.name}>
                <Link
                  href={item.url}
                  className={`hover:text-primary block py-2 text-lg font-semibold transition-colors ${item.emphasis ? "from-primary to-primary-light inline-block rounded-full bg-gradient-to-r px-4 text-[#fff]" : isActive(item.url, pathname) ? "text-primary" : "text-text-dark"}`}
                  aria-current={
                    isCurrent(item.url, pathname) ? "page" : undefined
                  }
                >
                  {item.name}
                </Link>
                {item.children?.length > 0 && (
                  <details
                    className="group/mobile-submenu"
                    open={item.children.some((child) =>
                      isActive(child.url, pathname),
                    )}
                  >
                    <summary className="text-text-light hover:text-primary cursor-pointer list-none py-2 pl-2 text-sm font-medium transition-colors [&::-webkit-details-marker]:hidden">
                      Explore {item.name}
                    </summary>
                    <ul className="border-primary/20 space-y-1 border-l-2 py-1 pl-4">
                      {item.children.map((child) => (
                        <li key={child.url}>
                          <Link
                            href={child.url}
                            className={`hover:text-primary relative block py-2 text-sm transition-all ${isActive(child.url, pathname) ? "text-primary before:bg-primary font-bold before:absolute before:top-1/2 before:-left-4 before:h-4 before:w-1 before:-translate-y-1/2 before:rounded-full before:content-['']" : "text-text-light"}`}
                            aria-current={
                              isCurrent(child.url, pathname)
                                ? "page"
                                : undefined
                            }
                          >
                            {child.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </li>
            ))}
          </ul>
          <a
            className="text-text-light mt-8 block text-center text-sm"
            href={`tel:${config.params.footer_phone}`}
          >
            Call us: {config.params.footer_phone}
          </a>
        </nav>
      </aside>
    </header>
  );
}
