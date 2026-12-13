import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { siteSettings } from "../lib/content";
import { usePageMeta } from "../lib/usePageMeta";

export default function NotFoundPage() {
  usePageMeta("Page not found");

  return (
    <section className="flex min-h-[75vh] items-center bg-ivory px-5 pb-20 pt-36 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1400px]">
        <p className="eyebrow text-earth">404 · Off the path</p>
        <h1 className="mt-6 max-w-2xl font-serif text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.02] text-forest">
          This page is not part of the field notes.
        </h1>
        <p className="mt-5 max-w-lg text-[0.96rem] leading-[1.8] text-charcoal/60">
          The address may be incorrect, or the content may have been moved. Return to the cover
          page to continue exploring the {siteSettings.location} study.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-3 border border-forest px-5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-ivory"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
          Back to the cover page
        </Link>
      </div>
    </section>
  );
}
