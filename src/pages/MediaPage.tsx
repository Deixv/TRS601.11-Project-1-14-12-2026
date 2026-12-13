import { Download, Film, ShieldAlert, Subtitles } from "lucide-react";
import { assetUrl, media, publishedVideos, siteSettings, videoSource } from "../lib/content";
import { usePageMeta } from "../lib/usePageMeta";
import { NoticePanel, PageHeader, StatusPill } from "../components/Editorial";
import VideoPlayer from "../components/VideoPlayer";

export default function MediaPage() {
  usePageMeta(media.heading, media.intro);

  const videos = publishedVideos();
  const featured = videos.find((video) => video.featured) ?? videos[0];
  const additional = videos.filter((video) => video.id !== featured?.id);
  const extraReserved = media.additional.filter((item) => item.published);

  return (
    <div className="bg-paper">
      <PageHeader
        kicker={media.kicker}
        title={media.heading}
        intro={media.intro}
        aside={
          <div className="border border-forest/15 bg-paper p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow text-forest/45">Recording file</p>
              <Film aria-hidden="true" className="h-4 w-4 text-earth" strokeWidth={1.5} />
            </div>
            <dl className="mt-4">
              {media.specs.slice(0, 4).map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 border-b border-forest/10 py-2.5 last:border-0"
                >
                  <dt className="text-[0.6rem] uppercase tracking-[0.13em] text-charcoal/40">
                    {spec.label}
                  </dt>
                  <dd className="max-w-[62%] text-right text-[0.78rem] text-forest/80">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusPill tone="pending">{featured?.status ?? "Publication pending"}</StatusPill>
              <StatusPill tone="reference">Local media</StatusPill>
            </div>
          </div>
        }
      />

      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-10">
          <NoticePanel label="Media status">{media.notice}</NoticePanel>
        </div>

        {featured ? (
          <section className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <VideoPlayer video={featured} />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-forest/15 pt-4">
                <p className="text-[0.68rem] uppercase tracking-[0.13em] text-charcoal/40">
                  {featured.category} · {featured.duration}
                </p>
                <div className="flex flex-wrap gap-3">
                  {featured.subtitleSrc && (
                    <a
                      href={assetUrl(featured.subtitleSrc)}
                      download
                      className="inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-forest/60 transition-colors hover:text-forest"
                    >
                      <Download aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Download .vtt
                    </a>
                  )}
                  <a
                    href={videoSource(featured)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-forest/60 transition-colors hover:text-forest"
                  >
                    Open video file
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="eyebrow text-earth">{featured.category}</p>
              <h2 className="mt-4 font-serif text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1] text-forest">
                {featured.title}
              </h2>
              <p className="mt-2 font-serif text-[0.98rem] italic text-charcoal/50">
                {featured.subtitleTitle}
              </p>
              <p className="mt-5 text-[0.9rem] leading-[1.8] text-charcoal/62">
                {featured.description}
              </p>

              <dl className="mt-7 border-t border-forest/15">
                {media.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 border-b border-forest/10 py-2.5"
                  >
                    <dt className="text-[0.6rem] uppercase tracking-[0.13em] text-charcoal/40">
                      {spec.label}
                    </dt>
                    <dd className="max-w-[60%] text-right text-[0.76rem] leading-snug text-forest/80">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-[0.68rem] leading-relaxed text-charcoal/40">
                {featured.externalUrlNote}
              </p>
            </div>
          </section>
        ) : (
          <div className="border border-dashed border-forest/25 px-6 py-16 text-center">
            <Film aria-hidden="true" className="mx-auto h-6 w-6 text-forest/30" strokeWidth={1.25} />
            <p className="mt-4 font-serif text-xl text-forest">
              No interview film is currently published.
            </p>
            <p className="mt-2 text-[0.84rem] text-charcoal/50">
              Add or publish a video entry in content/media.json through Pages CMS.
            </p>
          </div>
        )}

        {/* Captions and consent */}
        <section className="mt-14 grid gap-px bg-forest/15 border border-forest/15 sm:grid-cols-2">
          <div className="bg-paper p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Subtitles aria-hidden="true" className="h-4 w-4 text-earth" strokeWidth={1.5} />
              <h2 className="font-serif text-[1.35rem] text-forest">{media.captionsHeading}</h2>
            </div>
            <p className="mt-4 text-[0.84rem] leading-[1.8] text-charcoal/60">{media.captionsText}</p>
            <p className="mt-4 text-[0.66rem] uppercase tracking-[0.1em] text-charcoal/35">
              Track language · {featured?.subtitleLanguage ?? "en"} · WebVTT
            </p>
          </div>
          <div className="bg-ivory p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ShieldAlert aria-hidden="true" className="h-4 w-4 text-earth" strokeWidth={1.5} />
              <h2 className="font-serif text-[1.35rem] text-forest">{media.consentHeading}</h2>
            </div>
            <p className="mt-4 text-[0.84rem] leading-[1.8] text-charcoal/60">{media.consentText}</p>
            <p className="mt-4 text-[0.66rem] leading-relaxed text-charcoal/40">
              {siteSettings.permissionNote}
            </p>
          </div>
        </section>

        {/* Additional media */}
        <section className="mt-16 border-t border-forest/20 pt-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow text-earth">Reserved collection</p>
              <h2 className="mt-4 font-serif text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.12] text-forest">
                {media.additionalHeading}
              </h2>
              <p className="mt-3 text-[0.86rem] leading-[1.8] text-charcoal/55">
                {media.additionalIntro}
              </p>
            </div>
            <StatusPill tone="muted">Managed in Pages CMS</StatusPill>
          </div>

          {[...additional, ...extraReserved].length > 0 ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[...additional, ...extraReserved].map((item) => (
                <article key={item.title} className="border border-forest/15 bg-ivory p-5">
                  <div className="flex items-center justify-between">
                    <Film aria-hidden="true" className="h-4 w-4 text-forest/35" strokeWidth={1.5} />
                    <span className="text-[0.58rem] uppercase tracking-[0.13em] text-earth">
                      {"status" in item ? item.status : "Published"}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-[1.2rem] leading-snug text-forest">{item.title}</h3>
                  <p className="mt-2 text-[0.78rem] leading-[1.7] text-charcoal/55">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-7 border border-dashed border-forest/25 p-8 sm:p-10">
              <p className="font-serif text-[1.3rem] text-forest/80">
                No additional recordings are published yet.
              </p>
              <p className="mt-2 max-w-xl text-[0.82rem] leading-relaxed text-charcoal/50">
                This space is ready for a field trip recap or further interview clips. Upload the
                media, complete the corresponding entry in content/media.json and set it to
                published — no code change is required.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
