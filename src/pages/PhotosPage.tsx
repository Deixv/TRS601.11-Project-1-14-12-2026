import { useMemo, useState } from "react";
import { Camera, ImageOff, Maximize2, ShieldCheck } from "lucide-react";
import { assetUrl, gallery, publishedPhotos, siteSettings, type Photo } from "../lib/content";
import { usePageMeta } from "../lib/usePageMeta";
import { NoticePanel, PageHeader, StatusPill } from "../components/Editorial";
import Lightbox from "../components/Lightbox";

const SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

const RATIOS = [
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[4/3]",
];

export default function PhotosPage() {
  usePageMeta(gallery.heading, gallery.intro);

  const photos = publishedPhotos();
  const [filter, setFilter] = useState("All photographs");
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filtered = useMemo(
    () => (filter === "All photographs" ? photos : photos.filter((photo) => photo.category === filter)),
    [filter, photos],
  );
  const lightboxable = filtered.filter((photo) => Boolean(photo.image));
  const lightboxIndex = lightboxable.findIndex((photo) => photo.id === lightboxId);

  const counts = {
    total: photos.length,
    images: photos.filter((photo) => photo.image).length,
    pending: photos.filter((photo) => !photo.image).length,
  };

  return (
    <div className="bg-paper">
      <PageHeader
        kicker={gallery.kicker}
        title={gallery.heading}
        intro={gallery.intro}
        aside={
          <div className="border border-forest/15 bg-paper p-6">
            <p className="eyebrow text-forest/45">Archive record</p>
            <div className="mt-5 grid grid-cols-3 gap-4 border-b border-forest/12 pb-5">
              <div>
                <p className="font-serif text-[1.9rem] leading-none text-forest">{counts.total}</p>
                <p className="mt-1.5 text-[0.6rem] uppercase tracking-[0.1em] text-charcoal/40">
                  planned slots
                </p>
              </div>
              <div>
                <p className="font-serif text-[1.9rem] leading-none text-forest">{counts.images}</p>
                <p className="mt-1.5 text-[0.6rem] uppercase tracking-[0.1em] text-charcoal/40">
                  visual entries
                </p>
              </div>
              <div>
                <p className="font-serif text-[1.9rem] leading-none text-earth">{counts.pending}</p>
                <p className="mt-1.5 text-[0.6rem] uppercase tracking-[0.1em] text-charcoal/40">
                  pending
                </p>
              </div>
            </div>
            <p className="mt-4 text-[0.72rem] leading-relaxed text-charcoal/55">
              {siteSettings.permissionNote}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusPill tone="reference">Reference imagery</StatusPill>
              <StatusPill tone="pending">Consent pending</StatusPill>
            </div>
          </div>
        }
      />

      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-10">
          <NoticePanel label="A note on the image set">{gallery.notice}</NoticePanel>
        </div>

        <div className="flex flex-col gap-5 border-b border-forest/15 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photographs by category">
            {["All photographs", ...gallery.categories].map((category) => {
              const count =
                category === "All photographs"
                  ? photos.length
                  : photos.filter((photo) => photo.category === category).length;
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 border px-3.5 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "border-forest bg-forest text-ivory"
                      : "border-forest/20 text-forest/65 hover:border-forest/50 hover:text-forest"
                  }`}
                >
                  {category}
                  <span className={`text-[0.6rem] ${active ? "text-ivory/50" : "text-charcoal/35"}`}>
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[0.68rem] uppercase tracking-[0.13em] text-charcoal/40">
            Click an image to open the viewer
          </p>
        </div>

        {/* Gallery */}
        <div className="mt-8 grid grid-flow-dense gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
          {filtered.map((photo, index) => {
            const span = SPANS[index % SPANS.length];
            const ratio = RATIOS[index % RATIOS.length];
            return (
              <article key={photo.id} className={`${span} flex flex-col`}>
                {photo.image ? (
                  <button
                    type="button"
                    onClick={() => setLightboxId(photo.id)}
                    className="photo-zoom group relative block w-full overflow-hidden bg-forest/10 text-left"
                    aria-label={`Open photograph: ${photo.title}`}
                  >
                    <div className={`${ratio} w-full overflow-hidden`}>
                      <PhotoImage photo={photo} />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />
                    <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-ivory/35 bg-forest-deep/30 text-ivory/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <span className="text-[0.58rem] uppercase tracking-[0.14em] text-ivory/75">
                        {String(photo.order).padStart(2, "0")} · {photo.category}
                      </span>
                      <StatusPill tone={photo.status === "Reference image" ? "reference" : "verified"}>
                        {photo.status}
                      </StatusPill>
                    </div>
                  </button>
                ) : (
                  <PendingPhoto photo={photo} ratio={ratio} />
                )}

                <div className="flex flex-1 flex-col border-t border-forest/15 pt-4">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-serif text-[1.24rem] leading-snug text-forest">{photo.title}</h2>
                    <span className="mt-1 shrink-0 font-serif text-[0.72rem] tabular-nums text-earth">
                      {String(photo.order).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 text-[0.78rem] leading-[1.7] text-charcoal/55">{photo.caption}</p>
                  <p className="mt-3 flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.1em] text-charcoal/35">
                    <Camera aria-hidden="true" className="h-3 w-3" strokeWidth={1.5} />
                    {photo.permission}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 border border-dashed border-forest/25 px-6 py-16 text-center">
            <ImageOff aria-hidden="true" className="mx-auto h-6 w-6 text-forest/30" strokeWidth={1.25} />
            <p className="mt-4 font-serif text-xl text-forest">No photographs in this category yet.</p>
            <p className="mt-2 text-[0.84rem] text-charcoal/50">
              Add a gallery entry through Pages CMS and it will appear here automatically.
            </p>
          </div>
        )}

        {/* Documentation coverage */}
        <section className="mt-20 border-t border-forest/20 pt-10">
          <div className="grid gap-9 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow text-earth">Integrity record</p>
              <h2 className="mt-4 font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.12] text-forest">
                {gallery.coverageHeading}
              </h2>
              <p className="mt-4 text-[0.84rem] leading-[1.8] text-charcoal/55">{gallery.coverageNote}</p>
              <div className="mt-6 flex items-start gap-3 border border-forest/15 bg-ivory p-4">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-earth"
                  strokeWidth={1.5}
                />
                <p className="text-[0.72rem] leading-relaxed text-charcoal/55">
                  {gallery.permissionNote}
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="grid grid-cols-2 gap-px bg-forest/15 sm:grid-cols-5">
                {gallery.coverage.map((entry) => (
                  <li key={entry.participant} className="bg-paper p-4">
                    <p className="font-serif text-[1rem] text-forest">{entry.participant}</p>
                    <p className="mt-1 text-[0.58rem] uppercase tracking-[0.1em] text-earth">
                      {entry.groupPhoto}
                    </p>
                    <p className="mt-3 text-[0.6rem] uppercase tracking-[0.1em] text-charcoal/35">
                      Group photo
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.68rem] leading-relaxed text-charcoal/40">
                The planned six-photograph set does not confirm coverage of every interview encounter.
                Update content/gallery.json only when original images and written permission are on file.
              </p>
            </div>
          </div>
        </section>
      </div>

      {lightboxId && lightboxIndex >= 0 && (
        <Lightbox
          photos={lightboxable}
          startIndex={lightboxIndex}
          onClose={() => setLightboxId(null)}
        />
      )}
    </div>
  );
}

function PhotoImage({ photo }: { photo: Photo }) {
  return (
    <img
      src={assetUrl(photo.image)}
      alt={photo.alt}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
    />
  );
}

function PendingPhoto({ photo, ratio }: { photo: Photo; ratio: string }) {
  return (
    <div className={`relative w-full overflow-hidden border border-forest/15 bg-forest ${ratio}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F5F2EA 1px, transparent 1px), linear-gradient(to bottom, #F5F2EA 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="absolute inset-0 flex flex-col justify-between p-5 text-ivory sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center border border-ivory/25 text-ivory/70">
            <ImageOff aria-hidden="true" className="h-4 w-4" strokeWidth={1.25} />
          </span>
          <StatusPill tone="pending">{photo.status}</StatusPill>
        </div>
        <div>
          <p className="eyebrow text-earth">Documentation pending</p>
          <p className="mt-3 max-w-[18ch] font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] text-ivory">
            {photo.title}
          </p>
          <p className="mt-3 text-[0.68rem] uppercase tracking-[0.12em] text-ivory/40">
            {photo.category}
          </p>
        </div>
      </div>
    </div>
  );
}
