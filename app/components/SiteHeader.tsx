"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import { NAV_ITEMS, resolveNavHref, type SitePath } from "./siteNavigation";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "#", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { label: "X", href: "#", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.732-8.853L1.999 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { label: "Instagram", href: "#", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
  { label: "Facebook", href: "#", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
  { label: "YouTube", href: "#", path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
  { label: "Telegram", href: "#", path: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" },
  { label: "WhatsApp", href: "#", path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" },
  { label: "WeChat", href: "#", path: "M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-7.063-6.122zm-3.494 3.033c.535 0 .969.44.969.983a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.543.434-.983.969-.983zm4.981 0c.535 0 .969.44.969.983a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.543.434-.983.969-.983z" },
  { label: "Discord", href: "#", path: "M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.082.114 18.105.133 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" },
];

function cx(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

type SiteHeaderProps = {
  currentPath?: SitePath;
};

const DARK_PATHS: SitePath[] = ["/evolution", "/instruments", "/ecosystem"];

export default function SiteHeader({ currentPath = "/" }: SiteHeaderProps) {
  const isDark = DARK_PATHS.includes(currentPath as SitePath);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [menuOpen]);

  const projectsHref = useMemo(() => resolveNavHref("#projects", currentPath), [currentPath]);
  const ctaHref = useMemo(() => resolveNavHref("#cta", currentPath), [currentPath]);
  const brandHref = currentPath === "/" ? "#hero" : "/";

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Scroll progress bar — single brand red */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-[#D42B27] z-50 transition-none"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-12">
        <div
          className={cx(
            "mt-3 rounded-2xl border transition-all duration-300",
            isDark
              ? scrolled
                ? "bg-[#070b14]/90 backdrop-blur-md border-white/10 shadow-md shadow-black/30"
                : "bg-[#070b14]/40 backdrop-blur-md border-white/8 shadow-sm"
              : scrolled
                ? "bg-white/95 backdrop-blur-md border-black/8 shadow-md shadow-black/[0.06]"
                : "bg-white/80 backdrop-blur-md border-black/5 shadow-sm"
          )}
        >
          <div className="flex items-center justify-between px-4 py-2.5 md:px-5">

            {/* Logo */}
            <a href={brandHref} className="flex items-center flex-shrink-0">
              <Image
                src="/assets/logo4.png"
                alt="iRWA"
                width={90}
                height={50}
                className="object-contain"
              />
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={resolveNavHref(item.href, currentPath)}
                  className={cx(
                    "relative px-3 py-2 text-[13px] font-medium transition-colors rounded-lg group",
                    isDark
                      ? "text-white/60 hover:text-white hover:bg-white/[0.06]"
                      : "text-black/60 hover:text-black hover:bg-black/[0.03]"
                  )}
                >
                  {item.label}
                  <span className="absolute inset-x-3 bottom-1 h-[2px] bg-[#D42B27] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full origin-left" />
                </a>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <a
                href={projectsHref}
                className={cx(
                  "hidden md:inline-flex items-center justify-center rounded-xl border px-4 py-2 text-[13px] font-semibold transition-colors hover:border-[#D42B27] hover:text-[#D42B27]",
                  isDark ? "border-white/20 text-white/70" : "border-black/15 text-black/70"
                )}
              >
                Projects
              </a>
              <a
                href={ctaHref}
                className="hidden md:inline-flex items-center justify-center rounded-xl px-4 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #D42B27, #4E83B8)" }}
              >
                Get Started
              </a>

              {/* Animated hamburger */}
              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
                className={cx(
                  "md:hidden relative w-11 h-11 flex items-center justify-center rounded-xl border transition",
                  isDark ? "border-white/15 hover:bg-white/[0.06]" : "border-black/10 hover:bg-black/[0.03]"
                )}
              >
                <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
                <div className="w-5 h-4 flex flex-col justify-between">
                  <span
                    className={cx(
                      "block h-0.5 rounded-full transition-all duration-300 origin-center",
                      isDark ? "bg-white/70" : "bg-black/70",
                      menuOpen ? "rotate-45 translate-y-[7px]" : ""
                    )}
                  />
                  <span
                    className={cx(
                      "block h-0.5 rounded-full transition-all duration-300",
                      isDark ? "bg-white/70" : "bg-black/70",
                      menuOpen ? "opacity-0 scale-x-0" : ""
                    )}
                  />
                  <span
                    className={cx(
                      "block h-0.5 rounded-full transition-all duration-300 origin-center",
                      isDark ? "bg-white/70" : "bg-black/70",
                      menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                    )}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu — bottom sheet */}
      <div
        className={cx(
          "md:hidden fixed inset-0 z-50 transition",
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          className={cx(
            "absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300",
            menuOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMenuOpen(false)}
        />

        {/* Sheet */}
        <div
          role="dialog"
          aria-modal="true"
          className={cx(
            "absolute left-3 right-3 bottom-3 rounded-3xl bg-white shadow-2xl overflow-hidden",
            "transition-all duration-300 ease-out",
            menuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
          style={{ paddingBottom: "max(env(safe-area-inset-bottom), 8px)" }}
        >
          {/* Sheet header */}
          <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-black/[0.06]">
            <Image src="/assets/logo4.png" alt="iRWA" width={70} height={38} className="object-contain" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-black/[0.05] hover:bg-black/10 transition text-black/50 text-lg font-light"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          {/* Nav links */}
          <div className="px-4 py-3 grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={resolveNavHref(item.href, currentPath)}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-black/75 hover:bg-[#D42B27]/[0.06] hover:text-[#D42B27] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="px-4 pt-1 pb-3">
            <a
              href={ctaHref}
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center rounded-xl py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #D42B27, #4E83B8)" }}
            >
              Request Demo
            </a>
          </div>

          {/* Social icons */}
          <div className="px-5 pt-2 pb-4 border-t border-black/[0.05]">
            <p className="text-[10px] uppercase tracking-[0.14em] text-black/30 mb-2">Follow us</p>
            <div className="flex flex-wrap gap-1">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  className="flex items-center justify-center w-9 h-9 rounded-xl text-black/40 hover:text-black hover:bg-black/[0.05] transition-colors duration-200"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
