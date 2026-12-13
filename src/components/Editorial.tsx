import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteSettings } from "../lib/content";

export function Wordmark({
  light = false,
  compact = false,
}: {
  light?: boolean;
  compact?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-3">
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className={`${compact ? "h-7 w-7" : "h-9 w-9"} shrink-0`}
        fill="none"
      >
        <path
          d="M5 28L18 8l13 20"
          stroke={light ? "#F5F2EA" : "#263D32"}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M11.5 28h13" stroke="#A68C6D" strokeWidth="1.4" />
        <path d="M13 20.5h10" stroke={light ? "#F5F2EA" : "#263D32"} strokeWidth="1" opacity="0.65" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-[0.94rem] font-semibold tracking-[0.16em] ${
            light ? "text-ivory" : "text-forest"
          }`}
        >
          {siteSettings.wordmarkPrimary}
        </span>
        <span
          className={`mt-1 font-sans text-[0.55rem] font-medium tracking-[0.25em] ${
            light ? "text-ivory/65" : "text-forest/55"
          }`}
        >
          {siteSettings.wordmarkSecondary}
        </span>
      </span>
    </span>
  );
}

export function SectionMarker({
  number,
  label,
  light = false,
  className = "",
}: {
  number?: string;
  label: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {number && (
        <span
          className={`font-serif text-sm tabular-nums ${light ? "text-earth" : "text-earth"}`}
        >
          {number}
        </span>
      )}
      <span
        className={`eyebrow ${light ? "text-ivory/65" : "text-forest/60"}`}
      >
        {label}
      </span>
      <span className={`h-px flex-1 ${light ? "bg-ivory/20" : "bg-forest/15"}`} aria-hidden="true" />
    </div>
  );
}

export function ArrowLink({
  to,
  children,
  light = false,
  external = false,
  className = "",
}: {
  to: string;
  children: ReactNode;
  light?: boolean;
  external?: boolean;
  className?: string;
}) {
  const classes = `editorial-link ${
    light ? "text-ivory hover:text-earth" : "text-forest hover:text-earth"
  } ${className}`;

  if (external) {
    return (
      <a href={to} target="_blank" rel="noreferrer noopener" className={classes}>
        <span>{children}</span>
        <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
      </a>
    );
  }

  return (
    <Link to={to} className={classes}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
    </Link>
  );
}

export function ActionLink({
  to,
  children,
  variant = "solid",
  light = false,
}: {
  to: string;
  children: ReactNode;
  variant?: string;
  light?: boolean;
}) {
  const base =
    "group inline-flex items-center justify-center gap-3 px-5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.17em] transition-colors duration-300";
  const solid = light
    ? "bg-ivory text-forest hover:bg-earth hover:text-forest-deep"
    : "bg-forest text-ivory hover:bg-olive";
  const outline = light
    ? "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10"
    : "border border-forest/25 text-forest hover:border-forest hover:bg-forest/5";

  return (
    <Link to={to} className={`${base} ${variant === "outline" ? outline : solid}`}>
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
        strokeWidth={1.75}
      />
    </Link>
  );
}

export function StatusPill({
  children,
  tone = "pending",
}: {
  children: ReactNode;
  tone?: "pending" | "reference" | "verified" | "muted";
}) {
  const tones: Record<string, string> = {
    pending: "border-earth/45 bg-earth/10 text-earth",
    reference: "border-olive/35 bg-olive/10 text-olive",
    verified: "border-olive/50 bg-olive/15 text-olive",
    muted: "border-forest/20 bg-forest/5 text-forest/60",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.14em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function NoticePanel({
  label,
  children,
  light = false,
}: {
  label: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <aside
      className={`border-l-2 py-3 pl-5 ${
        light ? "border-earth bg-ivory/5 text-ivory/70" : "border-earth bg-earth/[0.06] text-charcoal/70"
      }`}
    >
      <p className={`eyebrow mb-2 ${light ? "text-earth" : "text-earth"}`}>{label}</p>
      <div className="text-[0.86rem] leading-[1.7]">{children}</div>
    </aside>
  );
}

export function PageHeader({
  kicker,
  title,
  intro,
  aside,
}: {
  kicker: string;
  title: string;
  intro?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="relative border-b border-forest/12 bg-ivory">
      <div className="mx-auto max-w-[1400px] px-5 pb-14 pt-32 sm:px-8 lg:px-12 lg:pb-20 lg:pt-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-earth">{kicker}</p>
            <h1 className="mt-6 max-w-3xl font-serif text-[clamp(2.5rem,6vw,4.6rem)] leading-[1.02] tracking-[-0.02em] text-forest">
              {title}
            </h1>
            {intro && (
              <p className="mt-7 max-w-2xl text-[1.02rem] leading-[1.8] text-charcoal/70">{intro}</p>
            )}
          </div>
          {aside && <div className="lg:col-span-4 lg:pt-10">{aside}</div>}
        </div>
      </div>
    </header>
  );
}

export function Figure({
  src,
  alt,
  caption,
  className = "",
  imageClassName = "",
  loading = "lazy",
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imageClassName?: string;
  loading?: "lazy" | "eager";
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden bg-forest/10">
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={`h-full w-full object-cover ${imageClassName}`}
        />
      </div>
      {caption && (
        <figcaption className="mt-3 flex gap-3 text-[0.72rem] leading-relaxed text-charcoal/50">
          <span className="mt-[0.35rem] h-px w-5 shrink-0 bg-earth" aria-hidden="true" />
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
