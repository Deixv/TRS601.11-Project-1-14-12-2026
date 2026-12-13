import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  MapPin,
  Play,
  ShieldCheck,
} from "lucide-react";
import {
  assetUrl,
  findings,
  gallery,
  home,
  media,
  publishedPhotos,
  publishedThemes,
  publishedVideos,
  siteSettings,
  team,
} from "../lib/content";
import { usePageMeta } from "../lib/usePageMeta";
import {
  ActionLink,
  ArrowLink,
  SectionMarker,
  StatusPill,
} from "../components/Editorial";

export default function HomePage() {
  usePageMeta(home.projectTitle, home.subtitle);

  const themes = publishedThemes();
  const photos = publishedPhotos();
  const featuredPhotos = home.featuredPhotoIds
    .map((id) => photos.find((photo) => photo.id === id))
    .filter((photo): photo is NonNullable<typeof photo> => Boolean(photo));
  const featuredVideo =
    publishedVideos().find((video) => video.id === home.featuredVideoId) ?? publishedVideos()[0];
  const titleParts = home.titleAccent ? [home.title, home.titleAccent] : home.title.split(",");
  const show = (key: string) => home.sections[key] !== false;

  return (
    <div>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep text-ivory">
        <div className="absolute inset-0 -z-10">
          <img
            src={assetUrl(home.heroImage)}
            alt={home.heroAlt}
            className="hero-zoom h-full w-full object-cover object-[center_58%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/75 via-forest-deep/25 to-forest-deep/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/70 via-forest-deep/15 to-transparent" />
        </div>

        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-8 pt-28 sm:px-8 sm:pb-10 lg:px-12 lg:pb-12">
          <div className="flex flex-1 flex-col justify-end">
            <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                <div className="animate-rise flex items-center gap-4">
                  <span className="h-px w-9 bg-earth" aria-hidden="true" />
                  <p className="eyebrow text-ivory/75">{home.eyebrow}</p>
                </div>

                <h1 className="animate-rise mt-6 max-w-[16ch] font-serif text-[clamp(3rem,8vw,6.6rem)] leading-[0.98] tracking-[-0.025em] text-ivory">
                  {titleParts[0]}
                  {titleParts.length > 1 && (
                    <span className="block italic text-ivory/90">
                      {home.titleAccent ? titleParts[1] : `,${titleParts.slice(1).join(",")}`}
                    </span>
                  )}
                </h1>

                <p className="animate-rise mt-7 max-w-xl border-l border-earth/80 pl-4 text-[0.82rem] font-medium leading-relaxed text-ivory/80 sm:text-[0.92rem]">
                  {home.projectTitle}
                </p>

                <p className="animate-rise mt-6 max-w-lg text-[0.98rem] leading-[1.75] text-ivory/70">
                  {home.subtitle}
                </p>

                <div className="animate-rise mt-9 flex flex-wrap items-center gap-3">
                  {home.heroActions.map((action) => (
                    <ActionLink key={action.path} to={action.path} variant={action.style} light>
                      {action.label}
                    </ActionLink>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3 lg:col-start-10 lg:pb-1">
                <div className="border-t border-ivory/25 pt-5">
                  <p className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.17em] text-ivory/70">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-earth" strokeWidth={1.5} />
                    {home.location}
                  </p>
                  <dl className="mt-6 space-y-4">
                    {home.heroMeta.map((item) => (
                      <div key={item.label} className="border-b border-ivory/12 pb-3 last:border-0">
                        <dt className="text-[0.58rem] uppercase tracking-[0.18em] text-ivory/40">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-[0.86rem] text-ivory/85">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <StatusPill tone="reference">{home.course}</StatusPill>
                    <StatusPill tone="muted">{siteSettings.group}</StatusPill>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-ivory/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.64rem] uppercase tracking-[0.15em] text-ivory/50">
              <span>{home.course}</span>
              <span className="hidden h-3 w-px bg-ivory/25 sm:block" aria-hidden="true" />
              <span>Qualitative field research</span>
            </div>
            <p className="max-w-md text-[0.62rem] leading-relaxed text-ivory/40 sm:text-right">
              {home.heroCaption} · {home.heroImageNote}
            </p>
            <a
              href="#project-overview"
              className="group inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory/60 transition-colors hover:text-ivory"
            >
              Scroll
              <ArrowDown
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Overview                                                          */}
      {/* ---------------------------------------------------------------- */}
      {show("overview") && (
        <section id="project-overview" className="bg-paper py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-32">
                  <SectionMarker number="01" label={home.overviewKicker} />
                  <h2 className="mt-7 max-w-sm font-serif text-[clamp(2.1rem,3.5vw,3.1rem)] leading-[1.08] tracking-[-0.015em] text-forest">
                    {home.overviewTitle}
                  </h2>
                  <div className="mt-8 hidden items-center gap-3 text-[0.68rem] uppercase tracking-[0.16em] text-charcoal/45 lg:flex">
                    <span className="h-px w-8 bg-earth" aria-hidden="true" />
                    {findings.themes.length} themes from the fieldwork
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <div className="space-y-6">
                  {home.overview.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0
                          ? "font-serif text-[1.35rem] leading-[1.55] text-forest/90 sm:text-[1.5rem]"
                          : "text-[1rem] leading-[1.85] text-charcoal/72"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-12 border-t border-forest/15 pt-8">
                  <p className="eyebrow text-forest/50">Project objectives</p>
                  <ol className="mt-6 space-y-5">
                    {home.objectives.map((objective, index) => (
                      <li key={index} className="flex gap-5 border-b border-forest/10 pb-5 last:border-0">
                        <span className="mt-1 shrink-0 font-serif text-[0.95rem] tabular-nums text-earth">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[0.96rem] leading-[1.75] text-charcoal/72">{objective}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <ArrowLink to="/report">Read the field report</ArrowLink>
                  <ArrowLink to="/report#methodology">Review the method</ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Research at a glance                                             */}
      {/* ---------------------------------------------------------------- */}
      {show("glance") && (
        <section className="bg-forest py-18 text-ivory lg:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionMarker number="02" label={home.glanceKicker} light />
                <p className="mt-6 max-w-xs font-serif text-[1.5rem] leading-snug text-ivory/90">
                  An exploratory qualitative study of visitor perspectives.
                </p>
              </div>
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-8 lg:col-start-5 lg:grid-cols-4">
                {home.glance.map((item, index) => (
                  <div key={item.label} className="border-t border-ivory/20 pt-5">
                    <span className="text-[0.6rem] uppercase tracking-[0.19em] text-earth">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-4 font-serif text-[clamp(2.3rem,3.4vw,3.3rem)] leading-none text-ivory">
                      {item.value}
                    </p>
                    <p className="mt-3 text-[0.82rem] font-medium text-ivory/85">{item.label}</p>
                    <p className="mt-1.5 text-[0.72rem] leading-relaxed text-ivory/45">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 flex flex-col gap-4 border-t border-ivory/15 pt-6 sm:flex-row sm:items-start sm:justify-between">
              <p className="flex max-w-2xl items-start gap-3 text-[0.76rem] leading-relaxed text-ivory/50">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-earth"
                  strokeWidth={1.5}
                />
                {home.glanceNote}
              </p>
              <ArrowLink to="/report#methodology" light>
                Methods & evidence
              </ArrowLink>
            </div>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Research questions                                               */}
      {/* ---------------------------------------------------------------- */}
      {show("questions") && (
        <section className="bg-ivory py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionMarker number="03" label={home.questionsKicker} />
                <h2 className="mt-7 max-w-sm font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] text-forest">
                  {home.questionsTitle}
                </h2>
                <p className="mt-6 max-w-sm text-[0.9rem] leading-[1.8] text-charcoal/60">
                  {home.questionsIntro}
                </p>
              </div>

              <div className="lg:col-span-8">
                <ol className="border-t border-forest/20">
                  {home.researchQuestions.map((question, index) => (
                    <li key={index} className="border-b border-forest/20">
                      <Link
                        to="/report#introduction"
                        className="group flex items-start gap-5 py-7 sm:gap-8 sm:py-8"
                      >
                        <span className="mt-1 font-serif text-[1.05rem] tabular-nums text-earth">
                          RQ{index + 1}
                        </span>
                        <span className="flex-1 font-serif text-[1.45rem] leading-[1.35] text-forest transition-colors group-hover:text-olive sm:text-[1.9rem]">
                          {question}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-1 h-5 w-5 shrink-0 text-forest/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-earth"
                          strokeWidth={1.25}
                        />
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Field trip                                                        */}
      {/* ---------------------------------------------------------------- */}
      {show("fieldTrip") && (
        <section className="bg-paper py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <figure className="photo-zoom group relative overflow-hidden">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-forest/10">
                    <img
                      src={assetUrl(home.fieldTripImage)}
                      alt={home.fieldTripImageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/85 to-transparent p-5 pt-16 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <figcaption className="max-w-xs text-[0.7rem] leading-relaxed text-ivory/75">
                        {home.fieldTripImageCaption}
                      </figcaption>
                      <StatusPill tone="reference">Reference image</StatusPill>
                    </div>
                  </div>
                </figure>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <SectionMarker number="04" label={home.fieldTripKicker} />
                <h2 className="mt-7 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] leading-[1.08] tracking-[-0.015em] text-forest">
                  {home.fieldTripTitle}
                </h2>
                <div className="mt-7 space-y-5">
                  {home.fieldTrip.map((paragraph, index) => (
                    <p key={index} className="text-[0.98rem] leading-[1.85] text-charcoal/70">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <dl className="mt-9 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-forest/15 pt-7">
                  {home.fieldTripFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[0.6rem] uppercase tracking-[0.16em] text-charcoal/40">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 font-serif text-[1.05rem] leading-snug text-forest">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-9">
                  <ArrowLink to="/photos">Explore field photography</ArrowLink>
                </div>
              </div>
            </div>

            <figure className="mt-16 grid gap-8 border-t border-forest/15 pt-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="eyebrow text-earth">From the transcript</p>
              </div>
              <blockquote className="lg:col-span-8">
                <p className="font-serif text-[clamp(1.8rem,3.6vw,3.1rem)] leading-[1.25] text-forest">
                  <span aria-hidden="true" className="mr-2 text-earth">
                    “
                  </span>
                  {home.quote.text}
                  <span aria-hidden="true" className="text-earth">
                    ”
                  </span>
                </p>
                <figcaption className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.72rem] text-charcoal/50">
                  <span>{home.quote.attribution}</span>
                  <span className="h-3 w-px bg-forest/20" aria-hidden="true" />
                  <StatusPill tone={home.quote.verified ? "verified" : "pending"}>{home.quote.status}</StatusPill>
                </figcaption>
              </blockquote>
            </figure>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Findings preview                                                 */}
      {/* ---------------------------------------------------------------- */}
      {show("findings") && (
        <section className="border-y border-forest/12 bg-ivory py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-8 border-b border-forest/15 pb-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <SectionMarker number="05" label={home.findingsKicker} />
                <h2 className="mt-6 font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-forest">
                  {home.findingsTitle}
                </h2>
                <p className="mt-5 max-w-xl text-[0.94rem] leading-[1.8] text-charcoal/62">
                  {home.findingsIntro}
                </p>
              </div>
              <ArrowLink to="/report#findings">Read the findings</ArrowLink>
            </div>

            <div className="mt-10 grid gap-px bg-forest/15 sm:grid-cols-2 lg:grid-cols-6">
              {themes.map((theme, index) => (
                <Link
                  key={theme.id}
                  to="/report#findings"
                  className={`group flex flex-col bg-ivory p-6 transition-colors duration-300 hover:bg-forest sm:p-7 ${
                    index < 2 ? "lg:col-span-3" : "lg:col-span-2"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[1.1rem] text-earth">{theme.letter}</span>
                    <span className="text-[0.58rem] uppercase tracking-[0.16em] text-charcoal/35 transition-colors group-hover:text-ivory/40">
                      Theme {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-[1.35rem] leading-[1.25] text-forest transition-colors group-hover:text-ivory">
                    {theme.name}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.84rem] leading-[1.7] text-charcoal/62 transition-colors group-hover:text-ivory/65">
                    {theme.short}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-forest/12 pt-4 transition-colors group-hover:border-ivory/20">
                    <span className="text-[0.6rem] uppercase tracking-[0.15em] text-charcoal/40 transition-colors group-hover:text-ivory/45">
                      {theme.quotes.length > 0
                        ? `${theme.quotes.length} excerpt${theme.quotes.length > 1 ? "s" : ""}`
                        : "Preliminary finding"}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 text-forest/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-earth"
                      strokeWidth={1.5}
                    />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-7 flex items-start gap-3">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-earth"
                strokeWidth={1.5}
              />
              <p className="max-w-3xl text-[0.72rem] leading-relaxed text-charcoal/50">
                {findings.evidenceNote}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Featured photography                                              */}
      {/* ---------------------------------------------------------------- */}
      {show("photos") && (
        <section className="bg-paper py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionMarker number="06" label={home.photosKicker} />
                <h2 className="mt-6 font-serif text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.08] text-forest">
                  {home.photosTitle}
                </h2>
              </div>
              <div className="max-w-sm">
                <p className="text-[0.84rem] leading-[1.75] text-charcoal/58">{home.photosIntro}</p>
                <div className="mt-4">
                  <ArrowLink to="/photos">Open the gallery</ArrowLink>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-12">
              {featuredPhotos.map((photo, index) => (
                <Link
                  key={photo.id}
                  to="/photos"
                  className={`photo-zoom group relative block overflow-hidden bg-forest/10 ${
                    index === 0
                      ? "lg:col-span-5 lg:row-span-2"
                      : "lg:col-span-7"
                  }`}
                >
                  <div
                    className={`overflow-hidden ${
                      index === 0 ? "aspect-[4/5] lg:h-full" : "aspect-[16/9]"
                    }`}
                  >
                    <img
                      src={assetUrl(photo.image)}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div>
                      <p className="text-[0.56rem] uppercase tracking-[0.16em] text-earth">
                        {photo.category}
                      </p>
                      <p className="mt-1.5 font-serif text-[1.15rem] text-ivory">{photo.title}</p>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center border border-ivory/25 text-ivory/80">
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              ))}
              {featuredPhotos.length === 0 && (
                <div className="lg:col-span-12 border border-dashed border-forest/25 p-10 text-center text-sm text-charcoal/50">
                  Featured photographs will appear here once published through Pages CMS.
                </div>
              )}
            </div>

            <p className="mt-5 max-w-3xl text-[0.7rem] leading-relaxed text-charcoal/45">
              {gallery.notice}
            </p>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Featured media                                                    */}
      {/* ---------------------------------------------------------------- */}
      {show("media") && featuredVideo && (
        <section className="bg-forest-deep py-20 text-ivory lg:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <Link
                  to="/media"
                  aria-label={`Open ${featuredVideo.title}`}
                  className="group relative block overflow-hidden bg-forest"
                >
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={assetUrl(featuredVideo.poster)}
                      alt={`Poster for ${featuredVideo.title}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-forest-deep/25 transition-colors group-hover:bg-forest-deep/10" />
                  <span className="absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-ivory/50 bg-forest-deep/40 text-ivory backdrop-blur-sm transition-colors group-hover:bg-ivory group-hover:text-forest sm:h-20 sm:w-20">
                    <Play aria-hidden="true" className="ml-1 h-6 w-6" strokeWidth={1.25} />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-forest-deep/90 to-transparent p-5 pt-16">
                    <div>
                      <p className="text-[0.58rem] uppercase tracking-[0.16em] text-earth">
                        {featuredVideo.category}
                      </p>
                      <p className="mt-1.5 font-serif text-[1.2rem] text-ivory">{featuredVideo.title}</p>
                    </div>
                    <span className="hidden items-center gap-2 text-[0.62rem] uppercase tracking-[0.15em] text-ivory/60 sm:flex">
                      <Camera aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                      CC
                    </span>
                  </div>
                </Link>
              </div>

              <div className="lg:col-span-4 lg:col-start-9">
                <SectionMarker number="07" label={home.mediaKicker} light />
                <h2 className="mt-6 font-serif text-[clamp(2.1rem,3.7vw,3rem)] leading-[1.1] text-ivory">
                  {home.mediaTitle}
                </h2>
                <p className="mt-5 text-[0.94rem] leading-[1.8] text-ivory/60">{media.intro}</p>
                <dl className="mt-7 border-t border-ivory/15 pt-5">
                  <div className="flex items-baseline justify-between gap-4 border-b border-ivory/10 pb-3">
                    <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-ivory/40">Duration</dt>
                    <dd className="text-right text-[0.8rem] text-ivory/80">{featuredVideo.duration}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-ivory/10 py-3">
                    <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-ivory/40">
                      Captions
                    </dt>
                    <dd className="text-right text-[0.8rem] text-ivory/80">
                      WebVTT · {featuredVideo.subtitleLabel}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-3">
                    <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-ivory/40">Status</dt>
                    <dd className="text-right text-[0.8rem] text-earth">{featuredVideo.status}</dd>
                  </div>
                </dl>
                <div className="mt-7">
                  <ActionLink to="/media" variant="outline" light>
                    Open the interview film
                  </ActionLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Team & academic placeholders                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-forest/12 bg-ivory py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionMarker label={team.heading} />
              <h2 className="mt-6 max-w-sm font-serif text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.15] text-forest">
                The people and institution behind the fieldwork.
              </h2>
              <p className="mt-4 max-w-sm text-[0.82rem] leading-[1.75] text-charcoal/55">
                {team.intro}
              </p>
            </div>
            <div className="lg:col-span-4">
              <p className="eyebrow text-charcoal/40">Research team</p>
              <ul className="mt-5 space-y-4">
                {team.members.map((member, index) => (
                  <li
                    key={index}
                    className="flex items-baseline justify-between gap-4 border-b border-forest/12 pb-3"
                  >
                    <span className="font-serif text-[1.02rem] text-forest/85">{member.name}</span>
                    <span className="text-right text-[0.66rem] uppercase tracking-[0.1em] text-charcoal/40">
                      {member.role}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <p className="eyebrow text-charcoal/40">Academic details</p>
              <dl className="mt-5 space-y-4">
                {[team.institution, team.lecturer, team.course, team.submissionDate].map((item) => (
                  <div key={item.label}>
                    <dt className="text-[0.6rem] uppercase tracking-[0.15em] text-charcoal/35">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[0.84rem] text-forest/80">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Closing CTA                                                       */}
      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow text-earth">{home.cta.kicker}</p>
              <h2 className="mt-5 font-serif text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[1.03] tracking-[-0.025em] text-forest">
                {home.cta.title}
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="text-[0.9rem] leading-[1.8] text-charcoal/60">{home.cta.text}</p>
              <Link
                to={home.cta.path}
                className="group mt-6 inline-flex items-center gap-4 border-b border-forest/30 pb-2 text-[0.72rem] font-semibold uppercase tracking-[0.17em] text-forest transition-colors hover:border-earth hover:text-olive"
              >
                {home.cta.label}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
