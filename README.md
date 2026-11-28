# Fareed George Portfolio

## Install and run

```sh
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` type-checks the app, creates the Vite production bundle, then prerenders route metadata, `robots.txt`, and `sitemap.xml` into `dist`.

## Project structure

- `src/pages/` contains the home, project detail, and not-found routes.
- `src/components/` contains shared UI, project case studies, and SEO metadata.
- `src/data/` contains the site configuration, experience, skills, projects, and SEO helpers.
- `src/styles/` contains Sass tokens, theme definitions, and component styles.
- `public/` contains static public files, including social/favicon assets and fonts.
- `scripts/prerender-meta.mjs` generates static route HTML heads and sitemap/robots files.

## Theme tokens

Shared Sass values live in `src/styles/abstracts/_tokens.scss`. Theme-specific CSS custom properties live in `src/styles/themes/_themes.scss`; components consume those variables instead of hard-coding theme colors. The initial theme is `midnight-cobalt`.

## Editing portfolio content

- Update name, title, email, location, GitHub, CV path, and page copy in `src/data/config.ts`.
- Update work history in `src/data/experience.ts`.
- Update skill groups in `src/data/skills.ts`.
- Update case studies and their displayed order in `src/data/projects.ts`.

### Adding a project

Add a `Project` entry in `src/data/projects.ts` with a unique URL-safe `slug`, title, category, role, technologies, summary, responsibilities, sections, and media. The home work list, detail route, prerendered HTML, and sitemap are generated from this project list. Add real media assets under `public/` and use root-relative paths for `media.src`.

### Replacing the CV

The current CV is `public/documents/Fareed_George_Front_End_CV.docx`. For a replacement, put the file in `public/documents/` and set `CV_PATH` in `src/data/config.ts` to its root-relative URL, keeping the correct file extension (for example, `.pdf` or `.docx`). The download link uses the configured filename.

## Site URL and indexing

Copy `.env.example` to `.env.local` or set the values in the deployment environment:

- `VITE_SITE_URL`: canonical production origin, for example `https://example.com` (no path).
- `VITE_ALLOW_INDEXING`: `false` by default; set to `true` only when the production site should be indexed.

The site URL falls back to `DEFAULT_SITE_URL` in `src/data/config.ts`. Replace its placeholder or provide `VITE_SITE_URL`. When indexing is disabled, every page is marked `noindex, nofollow` and generated `robots.txt` disallows crawling. When enabled, generated robots rules allow crawling and point to the generated sitemap. The not-found page remains noindex.

## Vercel deployment

Import the repository into Vercel with the default Vite settings. Configure `VITE_SITE_URL` and `VITE_ALLOW_INDEXING` in the project environment variables before deploying. The build command generates nested project HTML files for direct visits while `vercel.json` retains the SPA rewrite and applies immutable caching to hashed `/assets/` files.

## Remaining replacement items

- `src/data/config.ts`: `DEFAULT_SITE_URL` needs the production domain if `VITE_SITE_URL` is not set.
- `src/data/projects.ts`: EduWave challenge details and screenshot/demo content; Government Digital Applications challenge and screenshot details; Inventory Management responsibilities, interface, and screenshot details; Additional Projects role, technologies, summary, responsibilities, section title/content, and media path/alt text.
