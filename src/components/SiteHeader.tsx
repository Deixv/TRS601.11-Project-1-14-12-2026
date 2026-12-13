import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { siteSettings } from "../lib/content";
import { Wordmark } from "./Editorial";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const transparent = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          transparent
            ? "border-b border-ivory/10 bg-gradient-to-b from-forest-deep/70 via-forest-deep/25 to-transparent text-ivory"
            : "border-b border-forest/12 bg-paper/95 text-forest backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:h-[84px] lg:px-12">
          <Link
            to="/"
            aria-label={`${siteSettings.siteName} — home`}
            className="shrink-0 transition-opacity hover:opacity-80"
          >
            <Wordmark light={transparent} />
          </Link>

          <div className="flex items-center gap-8">
            <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-9">
              {siteSettings.nav.map((item) => {
                const active =
                  item.path === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`group relative py-2 text-[0.68rem] font-semibold uppercase tracking-[0.19em] transition-colors ${
                      transparent
                        ? active
                          ? "text-ivory"
                          : "text-ivory/65 hover:text-ivory"
                        : active
                          ? "text-forest"
                          : "text-forest/55 hover:text-forest"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-px bg-earth transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </NavLink>
                );
              })}
            </nav>

            <Link
              to={siteSettings.navigationCta.path}
              className={`hidden items-center gap-2.5 border px-4 py-2.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 md:inline-flex ${
                transparent
                  ? "border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10"
                  : "border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-ivory"
              }`}
            >
              {siteSettings.navigationCta.label}
              <ArrowRight aria-hidden="true" className="h-3 w-3" strokeWidth={1.75} />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex h-10 w-10 items-center justify-center border transition-colors md:hidden ${
                transparent
                  ? "border-ivory/35 text-ivory hover:bg-ivory/10"
                  : "border-forest/20 text-forest hover:bg-forest/5"
              }`}
            >
              {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-40 flex flex-col bg-forest-deep pt-[72px] text-ivory md:hidden"
        >
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 pb-10 pt-8">
            <nav aria-label="Mobile" className="flex flex-col">
              {siteSettings.nav.map((item, index) => {
                const active =
                  item.path === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`flex items-baseline justify-between border-b border-ivory/12 py-5 ${
                      active ? "text-ivory" : "text-ivory/70"
                    }`}
                  >
                    <span className="font-serif text-3xl">{item.label}</span>
                    <span className="font-sans text-[0.6rem] tracking-[0.2em] text-earth">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="mt-10 space-y-4">
              <p className="eyebrow text-earth">{siteSettings.group} · {siteSettings.course}</p>
              <p className="max-w-xs font-serif text-xl leading-snug text-ivory/85">
                {siteSettings.location}
              </p>
              <Link
                to={siteSettings.navigationCta.path}
                className="inline-flex w-full items-center justify-between border border-ivory/30 px-5 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory"
              >
                {siteSettings.navigationCta.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
