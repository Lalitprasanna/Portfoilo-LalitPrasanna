# Lalit Prasanna G — Portfolio

A static, single-page developer portfolio built with React, TypeScript and Tailwind CSS.
No backend, no database, no APIs — all content lives in typed data files.

## Setup

```bash
npm install
npm run dev      # local development
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Configure your content

Everything editable lives in `data/`:

| File | What it holds |
| --- | --- |
| `data/personal.ts` | Name, title, summary, email, phone, LinkedIn/GitHub URLs, resume path, "Open to opportunities" badge, SEO title/description, nav sections |
| `data/skills.ts` | Skill groups, per-skill project context, core CS concepts, development stack layers |
| `data/projects.ts` | Both projects, their architecture flows, and the timeline |
| `data/certifications.ts` | Certifications, certificate URLs, education card |

### Placeholders to replace

These render as inert (non-clickable) elements until real URLs are supplied:

- `LINKEDIN_URL`, `GITHUB_URL` — `data/personal.ts`
- `PROJECT_1_GITHUB_URL`, `PROJECT_2_GITHUB_URL` — `data/projects.ts`
- `CERTIFICATE_URL_1` … `CERTIFICATE_URL_4` — `data/certifications.ts`

### Resume

Place the PDF at:

```
public/resume/Lalit-Prasanna-Resume.pdf
```

The path is configured via `personal.resume`.

## Deployment

**Vercel / Netlify** — connect the repository, framework preset "Vite",
build command `npm run build`, output directory `dist`.

**GitHub Pages**

1. Set `base: '/<repository-name>/'` in `vite.config.js`.
2. `npm run build`
3. Publish `dist/` (e.g. with `gh-pages -d dist`, or a GitHub Actions Pages workflow).

## Accessibility & motion

- Semantic landmarks, single `h1`, ordered heading hierarchy, skip link.
- Every interactive element is a real `button` or `a` with a visible focus ring.
- All animation is disabled under `prefers-reduced-motion: reduce`, including
  the scroll behaviour and the custom cursor (which is desktop-pointer only).
