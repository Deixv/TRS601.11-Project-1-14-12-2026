import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { assetUrl, type Photo } from "../lib/content";
import { StatusPill } from "./Editorial";

export default function Lightbox({
  photos,
  startIndex,
  onClose,
}: {
  photos: Photo[];
  startIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setIndex(startIndex);
  }, [startIndex]);

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus();
    };
  }, []);

  const next = () => setIndex((current) => (current + 1) % photos.length);
  const previous = () => setIndex((current) => (current - 1 + photos.length) % photos.length);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      }
      if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
        const focusable = dialog?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, photos.length]);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <div
      className="animate-fade fixed inset-0 z-[90] flex flex-col bg-forest-deep/97 text-ivory backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph ${index + 1} of ${photos.length}: ${photo.title}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-ivory/12 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="eyebrow text-earth">Field archive</span>
          <span className="hidden h-3 w-px bg-ivory/20 sm:block" aria-hidden="true" />
          <span className="hidden text-[0.68rem] uppercase tracking-[0.14em] text-ivory/45 sm:block">
            {photo.category}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-serif text-[0.85rem] tabular-nums text-ivory/65">
            {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory/80 transition-colors hover:border-ivory hover:text-ivory"
          >
            <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-5 sm:px-16 sm:py-8">
        <button
          type="button"
          onClick={previous}
          aria-label="Previous photograph"
          className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-forest-deep/55 text-ivory/80 transition-colors hover:border-ivory hover:text-ivory sm:left-5"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <img
          key={photo.id}
          src={assetUrl(photo.image)}
          alt={photo.alt}
          className="animate-fade max-h-[62vh] w-auto max-w-full object-contain sm:max-h-[66vh]"
        />

        <button
          type="button"
          onClick={next}
          aria-label="Next photograph"
          className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-forest-deep/55 text-ivory/80 transition-colors hover:border-ivory hover:text-ivory sm:right-5"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="border-t border-ivory/12 bg-forest-deep/60 px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[1.35rem] leading-snug text-ivory sm:text-[1.55rem]">
              {photo.title}
            </h2>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-ivory/55">{photo.caption}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <StatusPill tone={photo.status === "Reference image" ? "reference" : "pending"}>
              {photo.status}
            </StatusPill>
            <p className="w-full max-w-[16rem] text-[0.62rem] leading-relaxed text-ivory/35 sm:text-right">
              {photo.permission}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
