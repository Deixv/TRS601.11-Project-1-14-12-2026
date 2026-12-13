import siteSettingsRaw from "../../content/site-settings.json";
import homeRaw from "../../content/home.json";
import teamRaw from "../../content/team.json";
import galleryRaw from "../../content/gallery.json";
import mediaRaw from "../../content/media.json";
import findingsRaw from "../../content/findings.json";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  path: string;
}

export interface SiteSettings {
  siteName: string;
  wordmarkPrimary: string;
  wordmarkSecondary: string;
  nav: NavItem[];
  navigationCta: NavItem;
  course: string;
  group: string;
  location: string;
  footer: {
    statement: string;
    note: string;
    copyright: string;
    credits: string;
  };
  academic: {
    institution: string;
    course: string;
    group: string;
    lecturer: string;
    submission: string;
  };
  seo: { defaultDescription: string; socialImage: string };
  contentNote: string;
  permissionNote: string;
}

export interface TeamMember {
  name: string;
  role: string;
}

export interface Team {
  heading: string;
  intro: string;
  members: TeamMember[];
  lecturer: { label: string; value: string };
  course: { label: string; value: string };
  group: { label: string; value: string };
  institution: { label: string; value: string };
  submissionDate: { label: string; value: string };
  acknowledgement: string;
  permissionStatus: string;
}

export interface HomeContent {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  projectTitle: string;
  subtitle: string;
  location: string;
  course: string;
  heroImage: string;
  heroAlt: string;
  heroImageNote: string;
  heroCaption: string;
  heroMeta: { label: string; value: string }[];
  heroActions: { label: string; path: string; style: string }[];
  overviewKicker: string;
  overviewTitle: string;
  overview: string[];
  objectives: string[];
  researchQuestions: string[];
  glanceKicker: string;
  glance: { value: string; label: string; note: string }[];
  glanceNote: string;
  questionsKicker: string;
  questionsTitle: string;
  questionsIntro: string;
  fieldTripKicker: string;
  fieldTripTitle: string;
  fieldTrip: string[];
  fieldTripFacts: { label: string; value: string }[];
  fieldTripImage: string;
  fieldTripImageAlt: string;
  fieldTripImageCaption: string;
  quote: { text: string; attribution: string; status: string; verified?: boolean };
  findingsKicker: string;
  findingsTitle: string;
  findingsIntro: string;
  featuredPhotoIds: string[];
  photosKicker: string;
  photosTitle: string;
  photosIntro: string;
  mediaKicker: string;
  mediaTitle: string;
  featuredVideoId: string;
  reportPage: {
    kicker: string;
    title: string;
    intro: string;
    statusLabel: string;
    asideNote: string;
  };
  sections: Record<string, boolean>;
  cta: {
    kicker: string;
    title: string;
    text: string;
    label: string;
    path: string;
  };
}

export interface Photo {
  id: string;
  image: string;
  title: string;
  caption: string;
  alt: string;
  category: string;
  order: number;
  featured: boolean;
  published: boolean;
  status: string;
  permission: string;
}

export interface Gallery {
  kicker: string;
  heading: string;
  intro: string;
  notice: string;
  categories: string[];
  coverageHeading: string;
  coverageNote: string;
  coverage: { participant: string; groupPhoto: string }[];
  permissionNote: string;
  photos: Photo[];
}

export interface Video {
  id: string;
  title: string;
  subtitleTitle: string;
  description: string;
  src: string;
  /** Optional direct URL to an externally hosted MP4/WebM. Takes priority over `src`. */
  externalUrl?: string;
  poster: string;
  subtitleSrc: string;
  subtitleLanguage: string;
  subtitleLabel: string;
  duration: string;
  category: string;
  featured: boolean;
  published: boolean;
  order: number;
  status: string;
  externalUrlNote: string;
}

export interface MediaContent {
  kicker: string;
  heading: string;
  intro: string;
  notice: string;
  videos: Video[];
  specsHeading: string;
  specs: { label: string; value: string }[];
  captionsHeading: string;
  captionsText: string;
  consentHeading: string;
  consentText: string;
  additionalHeading: string;
  additionalIntro: string;
  additional: { title: string; description: string; status: string; published: boolean }[];
}

export interface Quote {
  text: string;
  attribution: string;
  participant: string;
  verified: boolean;
}

export interface Theme {
  id: string;
  letter: string;
  name: string;
  short: string;
  detail: string;
  quotes: Quote[];
  photo: string;
  order: number;
  published: boolean;
}

export interface FindingsContent {
  kicker: string;
  heading: string;
  intro: string;
  evidenceNote: string;
  themes: Theme[];
}

export interface ReportSection {
  slug: string;
  title: string;
  order: number;
  published: boolean;
  status: string;
  summary: string;
  body: string;
  sourcePath: string;
}

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

export const siteSettings = siteSettingsRaw as SiteSettings;
export const home = homeRaw as HomeContent;
export const team = teamRaw as Team;
export const gallery = galleryRaw as Gallery;
export const media = mediaRaw as MediaContent;
export const findings = findingsRaw as FindingsContent;

const rawReportFiles = import.meta.glob("/content/report/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

function parseFrontmatter(raw: string): {
  data: Record<string, string | boolean | number>;
  body: string;
} {
  const normalised = raw.replace(/\r\n/g, "\n");
  if (!normalised.startsWith("---\n")) return { data: {}, body: normalised };

  const end = normalised.indexOf("\n---", 4);
  if (end === -1) return { data: {}, body: normalised };

  const header = normalised.slice(4, end);
  const body = normalised.slice(end + 4).replace(/^\n+/, "");
  const data: Record<string, string | boolean | number> = {};

  header.split("\n").forEach((line) => {
    const separator = line.indexOf(":");
    if (separator === -1) return;
    const key = line.slice(0, separator).trim();
    let value: string | boolean | number = line.slice(separator + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1).replace(/\\"/g, '"');
    } else if (value === "true") {
      value = true;
    } else if (value === "false") {
      value = false;
    } else if (/^\d+$/.test(value)) {
      value = Number(value);
    }
    if (key) data[key] = value;
  });

  return { data, body };
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const reportSections: ReportSection[] = Object.entries(rawReportFiles)
  .map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    const title = typeof data.title === "string" ? data.title : path;
      return {
        slug: slugify(title.replace(/^[\d.\s]+/, "")),
        title,
      order: typeof data.order === "number" ? data.order : 99,
      published: data.published !== false,
      status: typeof data.status === "string" ? data.status : "",
      summary: typeof data.summary === "string" ? data.summary : "",
      body,
      sourcePath: path,
    };
  })
  .filter((section) => section.published)
  .sort((a, b) => a.order - b.order);

export function extractHeadings(body: string, depth = 2): { id: string; text: string }[] {
  return body
    .split("\n")
    .map((line) => {
      const match = line.match(/^(#{1,6})\s+(.+?)\s*$/);
      if (!match) return null;
      if (match[1].length !== depth) return null;
      return { id: slugify(match[2]), text: match[2] };
    })
    .filter((item): item is { id: string; text: string } => Boolean(item));
}

export function publishedPhotos(): Photo[] {
  return gallery.photos
    .filter((photo) => photo.published)
    .slice()
    .sort((a, b) => a.order - b.order);
}

export function publishedThemes(): Theme[] {
  return findings.themes
    .filter((theme) => theme.published)
    .slice()
    .sort((a, b) => a.order - b.order);
}

export function publishedVideos(): Video[] {
  return media.videos
    .filter((video) => video.published)
    .slice()
    .sort((a, b) => a.order - b.order);
}

function normaliseBase(value?: string | null): string | null {
  const raw = (value ?? "").trim();
  if (!raw || raw === "." || raw === "./") return null;
  if (/^https?:\/\//i.test(raw)) {
    try {
      const path = new URL(raw).pathname;
      return path.endsWith("/") ? path : `${path}/`;
    } catch {
      return null;
    }
  }
  const path = raw.startsWith("/") ? raw : `/${raw}`;
  return path.endsWith("/") ? path : `${path}/`;
}

const APP_ROUTES = new Set(["report", "photos", "media", "index.html", "404.html"]);

/**
 * Determine the path the site is served from.
 *
 * `vite-plugin-singlefile` forces Vite's base to "./", so `import.meta.env.BASE_URL`
 * is not reliable on GitHub Pages project sites. We resolve in this order:
 *
 * 1. An explicit non-root Vite base (kept if a future build config supplies one).
 * 2. The `<meta name="site-base">` value injected by the deploy workflow.
 * 3. The first URL segment (e.g. `/my-repository/`), unless it is one of our routes,
 *    which means the site is served from a domain root.
 */
export function resolveBasePath(): string {
  const envBase = normaliseBase(import.meta.env.BASE_URL);
  if (envBase && envBase !== "/") return envBase;

  let metaBase: string | null = null;
  if (typeof document !== "undefined") {
    metaBase = normaliseBase(
      document.querySelector<HTMLMetaElement>('meta[name="site-base"]')?.content,
    );
  }

  if (metaBase && metaBase !== "/") return metaBase;

  if (typeof window !== "undefined") {
    const [first] = window.location.pathname.split("/").filter(Boolean);
    if (first && !APP_ROUTES.has(first.toLowerCase())) {
      return `/${first}/`;
    }
  }

  return metaBase ?? "/";
}

export const basePath = resolveBasePath();

export function assetUrl(path?: string): string {
  if (!path) return "";
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  return `${basePath}${path.replace(/^\//, "")}`;
}

/**
 * Resolve a video's playable source. An external direct-file URL (for films
 * too large for the repository) overrides the locally uploaded file.
 */
export function videoSource(video: Video): string {
  const external = video.externalUrl?.trim();
  if (external) return external;
  return assetUrl(video.src);
}

export function absoluteRoute(path: string): string {
  const normalised = path.startsWith("/") ? path.slice(1) : path;
  return `${basePath}${normalised}`;
}
