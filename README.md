# Bản Lác Field Study — TRS601.11 / Project 1

A production-ready academic field-trip website documenting a qualitative tourism research project in **Bản Lác, Mai Châu, Vietnam**: *International tourist views on Bản Lác: tourism advantages, visitor experience and priorities for sustainable development*.

Four public pages — **Home**, **Report**, **Photos** and **Media** — are built with React, TypeScript, Vite, Tailwind CSS and Lucide icons. All editorial content and media metadata live in `/content` and `/public/assets`, are edited through **[Pages CMS](https://pagescms.org)**, and are deployed automatically to **GitHub Pages** by GitHub Actions.

> **Research integrity first.** The report presents eight brief interview encounters, some involving companions who responded together. Quotations are anonymised, no participant codes or response counts are claimed, and findings are explicitly exploratory. The two sources used — Braun & Clarke (2006) and Ritchie & Crouch (2003) — are listed in the report; no references have been invented.

---

## Quick start

```bash
npm install
npm run dev      # local development at http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the production build
```

Requires Node.js 20+.

### Editing content

All public copy, photographs, research themes, video metadata and report text come from editable files. In development, the Vite server reloads the page immediately after a content file is changed. A production deploy requires a rebuild (handled automatically by GitHub Actions).

```text
content/
  site-settings.json     wordmark, navigation, footer, academic details, SEO
  home.json              hero, overview, questions, field trip, featured photos & video
  team.json              student placeholders, lecturer, institution, submission date
  gallery.json           photograph entries, categories, consent & coverage records
  media.json             video library, captions, consent note, reserved recordings
  findings.json          research themes, evidence notes and quotations
  report/
    00-abstract.md
    01-introduction.md
    02-analytical-framework.md
    03-methodology.md
    04-findings.md
    05-discussion.md
    06-recommendations.md
    07-conclusion.md
    08-references.md
public/assets/
  images/                hero, photographs, video posters
  videos/                interview.mp4 (+ future recordings)
  subtitles/             interview.vtt
```

Every report file starts with editable frontmatter:

```markdown
---
title: "3. Methodology"
order: 3
published: true
status: "Eight interview encounters"
summary: "A one-line summary shown under the heading."
---
```

The Markdown body supports headings, paragraphs, lists, tables, blockquotes and two callout blocks:

```markdown
:::note
Research notes and evidence caveats.
:::

:::pending
Content that still needs verification before submission.
:::
```

---

## Asset replacement guide

The original field assets (six photographs, the ~12-minute interview video and its SRT file) were **not part of the supplied materials**. To keep the site complete and honest:

| Asset | What is currently in the repository | What you must publish |
| --- | --- | --- |
| `public/assets/images/hero.jpg`, `photo-01…03.jpg` | Clearly labelled **reference imagery** | Original field photographs taken in Bản Lác |
| `photo-04…06` | No image — an in-page **"Documentation pending"** placeholder | Original group / interview photographs, with consent |
| `public/assets/videos/interview.mp4` | 24-second **placeholder reel** with a "PLACEHOLDER REEL" slate | The edited interview video, compressed for web |
| `public/assets/subtitles/interview.vtt` | Caption-testing placeholders, **no interview dialogue** | WebVTT converted from the supplied SRT |
| `interview-poster.jpg` | Generated poster (interview setting, no identifiable people) | A poster frame extracted from the published film |

Replace files in place through Pages CMS (recommended) or by committing them. **Never add stock or generated images as if they were field photographs.** Update the caption/status and `permission` fields when you replace an item.

### Video and subtitle steps

1. Compress the film to H.264/AAC MP4 (720p is usually sufficient; target under ~50 MB, or host externally).
2. Place it in the repository **or** host it externally:
   - **Repository:** upload through **Video library → Video recordings → Uploaded video file** (stored in `public/assets/videos/`) and leave **External video URL** empty.
   - **External host:** upload the film to any static/CDN host that gives you a direct file link, then paste that link into **Video library → Video recordings → External video URL**. It accepts only a direct media file such as `https://cdn.example.com/interview.mp4` (MP4/WebM), not a YouTube, Vimeo or Facebook page URL. The external URL takes priority over the uploaded file, so clear it if you later switch back to a repository file.
3. Convert the SRT to WebVTT (change `00:00:01,000` to `00:00:01.000`, start with `WEBVTT`, keep timing) and upload to `public/assets/subtitles/`.
4. Remove personal names from captions. Preserve participants' meaning; correct only obvious transcription errors.
5. Set `poster` to a still from the film, publish, and check the CC button in the player.

---

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds the site on every push to `main` and on-demand from the Actions tab.

1. Create a GitHub repository and push this project to the `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push a commit (or run **Deploy to GitHub Pages** from the Actions tab).
4. The workflow calculates the base path automatically:
   - `https://<user>.github.io/<repo>/` for a project repository;
   - `https://<user>.github.io/` for a `<user>.github.io` repository.
5. The build copies `index.html` to `404.html` so that direct links to `/report`, `/photos` and `/media` resolve on GitHub Pages, and writes `.nojekyll`.

To deploy to a custom domain, add a `CNAME` file under `public/` and set the repository Pages domain; adjust the base detection to `/` in the workflow if you serve from the domain root.

### How the GitHub Pages base path works

`vite-plugin-singlefile` inlines the JS/CSS and forces Vite's base to `"./"`, which means `import.meta.env.BASE_URL` cannot be trusted for a project subpath. The site therefore resolves its base at runtime (`src/lib/content.ts`) in this order:

1. `<meta name="site-base">` — a non-root value written by the deploy workflow;
2. an explicit non-root Vite base;
3. the first URL segment (for example `/my-repository/`), unless it is one of the site's routes.

The workflow's **Inject deployment base** step rewrites the meta tag to `/<repository>/` (or `/` for a `<user>.github.io` repository) before copying `index.html` to `404.html`. The same value drives image, video and subtitle URLs and the router's `basename`, so every page works under a subpath.

**If you deploy a build without the injection step**, the runtime fallback still detects the repository segment, but the workflow is the reliable path for deep links. Do not remove the `<meta name="site-base">` tag from `index.html` or the injection step from the workflow.

### Manual build with a base path

```bash
npm run build -- --base="/your-repository-name/"
```

For a manual GitHub Pages upload, also set the meta tag before publishing:

```bash
sed -i 's|<meta name="site-base" content="/"|<meta name="site-base" content="/your-repository-name/"|' dist/index.html
cp dist/index.html dist/404.html
```

---

## Pages CMS setup (mandatory content workflow)

Pages CMS is a Git-based, authenticated editing interface. It commits content to GitHub; GitHub Actions builds and deploys. **There is no custom admin dashboard and no GitHub token in the frontend.**

### 1. Install and connect

1. Go to <https://app.pagescms.org> and sign in with GitHub.
2. Install the **Pages CMS GitHub App** and grant it access to this repository (at minimum read/write to contents for the chosen repository).
3. Choose the repository and the `main` branch. Pages CMS reads `.pages.yml` automatically.
4. Bookmark the project URL. Editors sign in with their own authorised GitHub account — do not share personal access tokens.

If collections do not appear, open **Configuration** in Pages CMS and check that `.pages.yml` validates (unknown keys are warnings; wrong field types block saving).

### 2. Media libraries

Uploads are stored in the repository and referenced publicly:

| Library | Repository folder | Public path | Allowed |
| --- | --- | --- | --- |
| Photographs & posters | `public/assets/images` | `/assets/images` | images, max 8 MB |
| Video files | `public/assets/videos` | `/assets/videos` | video, max 50 MB |
| Subtitle files | `public/assets/subtitles` | `/assets/subtitles` | `.vtt`, `.srt`, max 2 MB |

Prefer renaming uploads to stable, descriptive file names (for example `photo-07-village-lane.jpg`) so paths remain meaningful in content.

### 3. Common tasks

| Task | Where | Steps |
| --- | --- | --- |
| Change the homepage title | **Homepage** | Edit `title` / `titleAccent` → save. A commit and deploy start automatically. |
| Replace the hero image | **Homepage** → `heroImage` | Choose/upload, update `heroAlt`, `heroImageNote` and `heroCaption` → save. |
| Edit a report chapter | **Research report** | Open a chapter, edit title/order/status/summary/body, save. Reorder with `order`; unpublish with `published`. |
| Upload a photograph | **Photo gallery** → Photographs | Add entry, set a unique `id` (e.g. `photo-07`), upload `image`, add title, caption, alt, category, order, then publish. |
| Change a caption | **Photo gallery** | Edit `caption` (and `alt`/`permission`) → save. |
| Reorder photographs | **Photo gallery** | Drag the list or change `order`; the gallery sorts by it. |
| Hide a photograph | **Photo gallery** | Turn off `published` → it disappears from the public gallery. |
| Feature a photograph on the homepage | **Homepage** → `featuredPhotoIds` | Add the gallery entry's `id` to the list and save. |
| Replace the interview video | **Video library** | Upload a new **Uploaded video file**, or paste a direct **External video URL** (it wins if filled), then update `poster`, `duration` and `status` → save. |
| Add a new video | **Video library** → Videos | Add entry with unique `id`, set category/order/featured/published. |
| Replace subtitles | **Video library** | Upload the new `.vtt` and set `subtitleSrc`; check timing against the new video. |
| Add a research theme | **Research findings** → Themes | Add name, short description, detail, order, published. Only add quotations reproduced in the fieldwork report; keep attribution anonymised and do not add counts or participant codes. |
| Update team placeholders | **Team & academic details** | Replace `[Student name …]`, lecturer, institution and submission date. |
| Hide a homepage section | **Homepage** → Section visibility | Toggle the relevant boolean. |
| Update navigation/footer | **Site settings** | Edit labels/paths, footer text and academic fields. |

### 4. Publish workflow

1. Sign in to Pages CMS → select the repository.
2. Open a collection, make the edit, and press **Save**. Pages CMS commits to `main`.
3. GitHub Actions (**Deploy to GitHub Pages**) builds and deploys.
4. Allow a minute or two, then refresh the public site. Hard-refresh if a CDN copy is cached.
5. Use the **Publish site now** action in Pages CMS (configured in `.pages.yml`) to re-run the workflow manually.

---

## Content integrity rules for editors

These are not stylistic preferences; they protect the research:

- **Do not invent** quotations, participant counts, demographics, interview dates, references or findings beyond the supplied report.
- **Do not attribute** quotations to participant codes or add response counts. The fieldwork contains eight interview encounters, some shared by companions; the report deliberately keeps quotations anonymised.
- **Keep the three research questions unchanged** unless the approved brief is revised.
- **Mark pending evidence.** Keep `status` labels ("pending", "preliminary", "draft") until verified data replaces them.
- **Quantities are not findings.** Do not add "X of 10 participants said…" without a coded, verified dataset.
- **Consent before publication.** Identifiable photographs and recordings require permission. The gallery tracks the eight interview encounters as *Pending* until images and consent are on file.
- **Both positive and negative perspectives** must remain in the findings and report.

## Troubleshooting deployments

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Site loads but images/video 404 | Base path mismatch or file not committed | Check `npm run build -- --base="/repo/"`; confirm files exist under `public/assets/…`; re-run the workflow. |
| 404 page at `/<repo>/`, images broken, logo jumps to `https://<user>.github.io/` | Built without the deployment base: the router and asset URLs assumed the domain root. Fixed by the `<meta name="site-base">` injection. | Push the current code, re-run the workflow, confirm the log says `Injected base /<repo>/ into index.html and 404.html`, then hard-refresh (Ctrl+F5). |
| Blank page after deploy | Router basename/base mismatch | Confirm the workflow passes the repository base and the injection step ran; verify `basePath` in `src/lib/content.ts`. |
| Direct `/report` link 404s | `404.html` missing | The workflow copies `dist/index.html` to `dist/404.html`; confirm that step ran. |
| Pages CMS shows no collections | App not installed or `.pages.yml` invalid | Reinstall the GitHub App for the repository; open Configuration and fix validation errors. |
| Edits saved but site unchanged | Workflow failed or is still running | Check the repository **Actions** tab; open the failing job log; run **Publish site now**. |
| Subtitles not shown | Wrong file/cross-origin or timing | Use a local `.vtt` under `/assets/subtitles/`, confirm MIME type `text/vtt`, and check cues against a local video player. |
| Video won't load | Codec, file size, or external URL is a page link | Export H.264/AAC MP4, reduce size, or use a direct `https://…/file.mp4` URL in **External video URL**. Clear that field to fall back to the uploaded file. |
| No box to paste a hosted video URL | Old `.pages.yml` with a `file` field only | Pull the latest code; **Video recordings** now has an **External video URL** text field beside the upload picker. |
| Build fails: `npm ci` errors | `package-lock.json` out of date | Run `npm install` locally, commit the updated lockfile. |

---

## Project structure

```text
.github/workflows/deploy.yml   build → 404 fallback → GitHub Pages deploy
.pages.yml                     Pages CMS configuration (collections + media libraries)
content/                       all editable JSON and Markdown content
public/assets/                 images, video, subtitles
public/404.html                (generated at deploy time)
src/
  App.tsx                      router and four routes
  components/                  header, footer, layout, editorial UI, video player, lightbox
  lib/content.ts               typed content loading, asset/base-path helpers
  lib/markdown.tsx             safe Markdown → React renderer (no dangerouslySetInnerHTML)
  pages/                       HomePage, ReportPage, PhotosPage, MediaPage, NotFoundPage
```

## Accessibility and performance notes

- Semantic landmarks, a skip link, visible focus states and keyboard-operable navigation.
- Lightbox: focus trap, arrow-key navigation, Escape to close, focus returned on close.
- Player: native captions track, CC toggle, playback speed, volume, progress, fullscreen.
- All content images use descriptive alt text from the CMS; gallery images are lazy-loaded.
- `prefers-reduced-motion` is respected. Build is a single-file bundle; fonts are loaded from Google Fonts with preconnect.

## Credits and placeholders

Course **TRS601.11**, Project 1, Group 3, Bản Lác, Mai Châu, Vietnam. Student names, lecturer, institution and submission date are intentionally editable placeholders in `content/team.json` and `content/site-settings.json`; they are not reproduced from another class's materials. The landscape and craft images currently shown are labelled reference imagery, and the video is a labelled placeholder reel pending the research team's original assets and publication consent.
