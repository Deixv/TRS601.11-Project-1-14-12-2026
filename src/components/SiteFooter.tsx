import { Link } from "react-router-dom";
import { ArrowUp, MapPin } from "lucide-react";
import { siteSettings, team } from "../lib/content";
import { ArrowLink, Wordmark } from "./Editorial";

export default function SiteFooter() {
  return (
    <footer className="border-t border-earth/40 bg-forest-deep text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Wordmark light />
            <p className="mt-8 max-w-md font-serif text-[1.65rem] leading-[1.35] text-ivory/92 sm:text-[1.85rem]">
              {siteSettings.footer.statement}
            </p>
            <p className="mt-6 flex items-center gap-2 text-[0.78rem] text-ivory/55">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-earth" strokeWidth={1.5} />
              {siteSettings.location}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              <ArrowLink to="/report" light>
                Read the report
              </ArrowLink>
              <ArrowLink to="/media" light>
                Watch the interview
              </ArrowLink>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
            <p className="eyebrow text-earth">Navigate</p>
            <ul className="mt-6 space-y-3.5">
              {siteSettings.nav.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[0.86rem] text-ivory/65 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="eyebrow text-earth">The project</p>
            <ul className="mt-6 space-y-3">
              <li className="text-[0.86rem] text-ivory/65">{siteSettings.course}</li>
              <li className="text-[0.86rem] text-ivory/65">{siteSettings.group}</li>
              <li className="text-[0.86rem] text-ivory/65">{siteSettings.location}</li>
              <li className="text-[0.86rem] text-ivory/65">Qualitative field research</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-earth">Academic information</p>
            <dl className="mt-6 space-y-4">
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-ivory/35">
                  {team.institution.label}
                </dt>
                <dd className="mt-1 text-[0.86rem] text-ivory/75">{team.institution.value}</dd>
              </div>
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-ivory/35">
                  {team.lecturer.label}
                </dt>
                <dd className="mt-1 text-[0.86rem] text-ivory/75">{team.lecturer.value}</dd>
              </div>
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-ivory/35">
                  {team.submissionDate.label}
                </dt>
                <dd className="mt-1 text-[0.86rem] text-ivory/75">{team.submissionDate.value}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-ivory/12 pt-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="text-[0.7rem] uppercase tracking-[0.13em] text-ivory/45">
              {siteSettings.footer.copyright}
            </p>
            <p className="text-[0.72rem] text-ivory/40">{siteSettings.footer.note}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <p className="text-[0.68rem] text-ivory/35">{siteSettings.contentNote}</p>
            <a
              href="#top"
              className="inline-flex items-center gap-2 border border-ivory/20 px-3 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory/65 transition-colors hover:border-ivory/50 hover:text-ivory"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="h-3 w-3" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
