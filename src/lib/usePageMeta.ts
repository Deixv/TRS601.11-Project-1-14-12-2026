import { useEffect } from "react";
import { siteSettings } from "./content";

export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    const siteName = siteSettings.siteName;
    document.title = title ? `${title} — ${siteName}` : `${siteName} — TRS601.16 / Project 1`;

    const existing = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const value = description ?? siteSettings.seo.defaultDescription;
    if (existing) {
      existing.setAttribute("content", value);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = value;
      document.head.appendChild(meta);
    }
  }, [title, description]);
}
