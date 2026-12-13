import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, Printer, ShieldCheck } from "lucide-react";
import {
  extractHeadings,
  findings,
  home,
  publishedThemes,
  reportSections,
  siteSettings,
  team,
} from "../lib/content";
import { usePageMeta } from "../lib/usePageMeta";
import { Markdown } from "../lib/markdown";
import { PageHeader, StatusPill } from "../components/Editorial";

export default function ReportPage() {
  usePageMeta(home.reportPage.title, home.reportPage.intro);

  const [active, setActive] = useState(reportSections[0]?.slug ?? "");
  const [progress, setProgress] = useState(0);
  const themes = publishedThemes();
  const themeRange =
    themes.length > 0 ? `${themes[0].letter}–${themes[themes.length - 1].letter}` : "Themes";

  useEffect(() => {
    const onScroll = () => {
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>("[data-report-target]"),
      );
      const offset = 190;
      let current = targets[0]?.id ?? "";
      targets.forEach((target) => {
        const top = target.getBoundingClientRect().top;
        if (top <= offset) current = target.id;
      });
      setActive(current);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeChapter =
    reportSections.find(
      (section) =>
        section.slug === active ||
        extractHeadings(section.body).some((heading) => heading.id === active),
    )?.slug ?? active;

  return (
    <div className="bg-paper">
      <div className="no-print fixed inset-x-0 top-[72px] z-40 h-[2px] bg-forest/10 lg:top-[84px]">
        <div
          className="h-full bg-earth transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
          role="progressbar"
          aria-label="Report reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        />
      </div>

      <PageHeader
        kicker={`${siteSettings.course} · ${siteSettings.group} · Field report`}
        title={home.reportPage.title}
        intro={home.reportPage.intro}
        aside={
          <div className="border border-forest/15 bg-paper p-6 lg:p-7">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow text-forest/45">Report dossier</p>
              <FileText aria-hidden="true" className="h-4 w-4 text-earth" strokeWidth={1.5} />
            </div>
            <dl className="mt-5 space-y-0">
              {[
                { label: "Course", value: siteSettings.academic.course },
                { label: "Group", value: siteSettings.academic.group },
                { label: "Field site", value: siteSettings.location },
                { label: "Sections", value: `${reportSections.length} editable sections` },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 border-b border-forest/10 py-2.5"
                >
                  <dt className="text-[0.6rem] uppercase tracking-[0.14em] text-charcoal/40">
                    {row.label}
                  </dt>
                  <dd className="max-w-[62%] text-right text-[0.78rem] text-forest/80">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex items-center justify-between gap-3">
              <StatusPill tone="pending">{home.reportPage.statusLabel}</StatusPill>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-forest/60 transition-colors hover:text-forest"
              >
                <Printer aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                Print
              </button>
            </div>
            <p className="mt-5 border-t border-forest/10 pt-4 text-[0.74rem] leading-[1.7] text-charcoal/55">
              {home.reportPage.asideNote}
            </p>
          </div>
        }
      />

      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Desktop table of contents */}
          <aside className="no-print hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <p className="eyebrow border-b border-forest/15 pb-3 text-forest/45">
                Table of contents
              </p>
              <nav aria-label="Report table of contents" className="mt-4">
                <ol className="space-y-1">
                  {reportSections.map((section, index) => {
                    const isActive = activeChapter === section.slug;
                    const subs = extractHeadings(section.body);
                    return (
                      <li key={section.slug}>
                        <a
                          href={`#${section.slug}`}
                          aria-current={isActive ? "location" : undefined}
                          className={`flex items-start gap-2.5 py-2 text-[0.78rem] leading-snug transition-colors ${
                            isActive ? "text-forest" : "text-charcoal/50 hover:text-forest"
                          }`}
                        >
                          <span
                            className={`mt-0.5 shrink-0 font-serif text-[0.7rem] tabular-nums ${
                              isActive ? "text-earth" : "text-charcoal/30"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className={isActive ? "font-medium" : ""}>
                            {section.title.replace(/^[\d.\s]+/, "")}
                          </span>
                        </a>
                        {subs.length > 0 && isActive && (
                          <ul className="mb-2 ml-6 space-y-1 border-l border-forest/12 pl-3">
                            {subs.map((sub) => (
                              <li key={sub.id}>
                                <a
                                  href={`#${sub.id}`}
                                  className={`block py-1 text-[0.7rem] leading-snug transition-colors ${
                                    active === sub.id
                                      ? "text-earth"
                                      : "text-charcoal/40 hover:text-forest"
                                  }`}
                                >
                                  {sub.text}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="mt-8 border-t border-forest/15 pt-5">
                <p className="flex items-start gap-2 text-[0.68rem] leading-relaxed text-charcoal/45">
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-earth"
                    strokeWidth={1.5}
                  />
                  {team.permissionStatus}
                </p>
                <p className="mt-4 text-[0.66rem] uppercase tracking-[0.12em] text-charcoal/35">
                  Report prepared for {team.course.value} · {team.submissionDate.value}
                </p>
              </div>
            </div>
          </aside>

          {/* Report body */}
          <article className="min-w-0 lg:col-span-8 lg:col-start-5" id="report-body">
            <details className="no-print mb-10 border border-forest/15 bg-ivory lg:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-forest">
                Table of contents
                <span className="text-[0.6rem] font-normal text-charcoal/40">
                  {reportSections.length} sections
                </span>
              </summary>
              <nav aria-label="Report table of contents, mobile" className="border-t border-forest/12 px-5 py-3">
                <ol>
                  {reportSections.map((section, index) => (
                    <li key={section.slug} className="border-b border-forest/8 last:border-0">
                      <a
                        href={`#${section.slug}`}
                        className="flex items-baseline gap-3 py-2.5 text-[0.82rem] text-forest/80"
                      >
                        <span className="font-serif text-[0.7rem] text-earth">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {section.title.replace(/^[\d.\s]+/, "")}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>

            <div className="space-y-16 sm:space-y-20">
              {reportSections.map((section) => (
                <section
                  key={section.slug}
                  id={section.slug}
                  data-report-target
                  className="scroll-mt-28 border-t border-forest/15 pt-10 first:border-0 first:pt-0"
                >
                  <header className="mb-4">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="font-serif text-[0.95rem] tabular-nums text-earth">
                        {String(section.order).padStart(2, "0")}
                      </span>
                      <span className="h-px w-8 bg-forest/20" aria-hidden="true" />
                      {section.status && <StatusPill tone="pending">{section.status}</StatusPill>}
                    </div>
                    <h2 className="mt-4 font-serif text-[clamp(1.9rem,3.5vw,2.7rem)] leading-[1.1] tracking-[-0.015em] text-forest">
                      {section.title}
                    </h2>
                    {section.summary && (
                      <p className="mt-4 max-w-2xl font-serif text-[1.08rem] italic leading-[1.65] text-charcoal/55">
                        {section.summary}
                      </p>
                    )}
                  </header>

                  <div className="max-w-[74ch]">
                    <Markdown content={section.body} />
                  </div>
                </section>
              ))}
            </div>

            {/* Theme register — populated from content/findings.json through Pages CMS */}
            <section
              id="theme-register"
              aria-labelledby="theme-register-heading"
              className="mt-16 scroll-mt-28 border-t border-forest/20 pt-10"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-serif text-[0.95rem] tabular-nums text-earth">{themeRange}</span>
                <span className="h-px w-8 bg-forest/20" aria-hidden="true" />
                <span className="eyebrow text-forest/45">Findings register · managed content</span>
              </div>
              <h2
                id="theme-register-heading"
                className="mt-4 font-serif text-[clamp(1.8rem,3.2vw,2.4rem)] leading-tight text-forest"
              >
                Themes from the conversations
              </h2>
              <p className="mt-3 max-w-2xl text-[0.9rem] leading-[1.75] text-charcoal/60">
                {findings.intro}
              </p>

              <div className="mt-8 space-y-px bg-forest/15">
                {themes.map((theme) => (
                  <article
                    key={theme.id}
                    id={`theme-${theme.id}`}
                    className="scroll-mt-28 bg-paper p-5 sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 font-serif text-[1.1rem] text-earth">{theme.letter}</span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-[1.3rem] leading-snug text-forest">
                          {theme.name}
                        </h3>
                        <p className="mt-2 text-[0.9rem] leading-[1.8] text-charcoal/68">
                          {theme.detail}
                        </p>
                        {theme.quotes.length > 0 && (
                          <div className="mt-4 space-y-3 border-l border-earth/60 pl-4">
                            {theme.quotes.map((quote, quoteIndex) => (
                              <blockquote key={quoteIndex}>
                                <p className="font-serif text-[1.02rem] italic leading-[1.6] text-forest/85">
                                  “{quote.text}”
                                </p>
                                <footer className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.64rem] text-charcoal/45">
                                  <span>{quote.attribution}</span>
                                  <StatusPill tone={quote.verified ? "verified" : "pending"}>
                                    {quote.verified ? "Fieldwork excerpt" : "Verification pending"}
                                  </StatusPill>
                                </footer>
                              </blockquote>
                            ))}
                          </div>
                        )}
                        <p className="mt-4 text-[0.7rem] uppercase tracking-[0.1em] text-charcoal/35">
                          {theme.short}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <p className="mt-5 max-w-2xl border-l-2 border-earth py-1 pl-4 text-[0.74rem] leading-relaxed text-charcoal/50">
                {findings.evidenceNote}
              </p>
            </section>

            <div className="no-print mt-16 border-t border-forest/20 pt-8">
              <p className="eyebrow text-earth">Continue reading</p>
              <div className="mt-5 grid gap-px bg-forest/15 sm:grid-cols-2">
                <Link
                  to="/photos"
                  className="group flex items-center justify-between gap-4 bg-paper p-5 transition-colors hover:bg-ivory"
                >
                  <span>
                    <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-charcoal/35">
                      Field evidence
                    </span>
                    <span className="mt-1.5 block font-serif text-[1.15rem] text-forest">
                      Photo gallery
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 text-forest/30 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
                <Link
                  to="/media"
                  className="group flex items-center justify-between gap-4 bg-paper p-5 transition-colors hover:bg-ivory"
                >
                  <span>
                    <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-charcoal/35">
                      Interview recording
                    </span>
                    <span className="mt-1.5 block font-serif text-[1.15rem] text-forest">
                      Video & subtitles
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 text-forest/30 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
