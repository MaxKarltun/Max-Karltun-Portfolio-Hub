![Max Karltun Portfolio - Featured Work](public/portfolio-preview.png)

# Max Karltun — Technical Project Portfolio

A fast, static portfolio that presents my strongest GitHub projects — data engineering, SQL/Snowflake, Python ETL, business intelligence, and full-stack work — as one curated, recruiter-friendly site.

**Live site:** https://maxkarltun.github.io/Max-Karltun-Portfolio-Hub/

This site does **not** duplicate any project code. Each card links to the original repository (and the live demo when one exists). Repository metadata is pulled from the public GitHub API at runtime; the featured list, ordering, descriptions, and tags are controlled by a single config file.

## Stack

| Layer | Choice | Why |
|---|---|---|
| UI | React 18 + JavaScript (ES6+) | Small, familiar, no framework overhead |
| Build / dev server | Vite 6 | Instant HMR, tiny production bundle |
| Styling | Tailwind CSS v4 | Utility classes, no config file needed |
| Icons | lucide-react | Tree-shaken SVG icons |
| Data | GitHub REST API (public, unauthenticated) | One request, cached 1 h in `localStorage` |
| Hosting | GitHub Pages via GitHub Actions | Free, automatic on every push to `main` |

No backend, database, tokens, or paid services. Production bundle is ~60 KB gzipped JS + ~9 KB CSS.

## Project structure

```
├── .github/workflows/deploy.yml   # Build + publish to GitHub Pages on push to main
├── public/
│   ├── favicon.svg
│   ├── max-karltun.jpg            # Portrait shown in hero + nav
│   └── screenshots/               # Local project screenshots (when a README has none)
├── scripts/
│   ├── find-readme-images.mjs     # Finds the first screenshot in each repo README
│   └── probe-links.mjs            # Checks GitHub Pages / README links for each repo
├── src/
│   ├── config/
│   │   ├── site.js                # Name, headline, bio, links, skills   ← EDIT THIS
│   │   └── projects.js            # Featured projects, categories, filters ← EDIT THIS
│   ├── components/                # Header, Hero, ProjectGrid, ProjectCard, Filters, Skills, Footer
│   ├── hooks/                     # useProjects (GitHub merge + cache), useTheme (dark/light)
│   ├── lib/github.js              # Fetch + cache + graceful fallback
│   ├── App.jsx, main.jsx, index.css
├── index.html                     # SEO meta tags, theme bootstrap
└── vite.config.js                 # base: '/Max-Karltun-Portfolio-Hub/'
```

## Run locally

Requires Node.js 18+ (tested on 22).

```bash
git clone https://github.com/MaxKarltun/Max-Karltun-Portfolio-Hub.git
cd Max-Karltun-Portfolio-Hub
npm install
npm run dev        # http://localhost:5173/Max-Karltun-Portfolio-Hub/
```

Other scripts:

```bash
npm run build      # Production build → dist/
npm run preview    # Serve the production build locally
```

## Maintaining the portfolio

Everything a visitor sees comes from two files. No component changes are needed for day-to-day updates.

### `src/config/site.js` — who you are

- `name`, `headline`, `tagline`, `bio`, `bioExtra`, `availability`
- `photo` — filename in `/public` (set to `''` to show the monogram instead)
- `links.github / linkedin / email / resume` — empty string hides that button
- `skillGroups` — the chips in the Technology section

### `src/config/projects.js` — what you show

Each entry looks like this:

```js
{
  repo: 'University-Database',          // exact GitHub repo name (case-sensitive)
  title: 'University Database',         // display title
  category: 'sql',                      // one of CATEGORIES ids
  featured: true,                       // adds the "Featured" badge
  description: '…',                     // overrides the GitHub description
  tech: ['SQL', 'Schema Design'],       // chips on the card; also drive the filter buttons
  image: 'https://raw.githubusercontent.com/…/shot.png',  // or 'screenshots/local.png'
  demo: 'https://maxkarltun.github.io/University-Database/', // optional live link
},
```

- **Order on the page = order in the array.** Move entries to reorder.
- **Filters** match on `category` *or* any `tech` chip (case-insensitive), so tagging a project `'Snowflake'` makes it appear under the Snowflake filter automatically.
- **Images**: use a `raw.githubusercontent.com` URL (no API cost) or drop a file into `public/screenshots/` and reference it by relative path. Projects without an image get a styled category placeholder.
- **Live links**: set `demo` explicitly. If omitted, the repository's GitHub *Website* field is used when present.
- Anything from GitHub (language, stars, last-updated) is merged in at runtime. If the API is unavailable or rate-limited, the site still renders fully from this file.

Helper scripts:

```bash
node scripts/find-readme-images.mjs   # prints the first non-badge image found in each README
node scripts/probe-links.mjs          # reports which repos have a working GitHub Pages site / README link
```

## Deploying to GitHub Pages

Deployment is automatic. One-time setup:

1. Push this repository to GitHub (`main` branch).
2. In the repo, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push any commit to `main` (or open **Actions → Deploy to GitHub Pages → Run workflow**).

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) installs dependencies, runs `npm run build`, and publishes `dist/`. The first run takes about 1–2 minutes; the site appears at

```
https://maxkarltun.github.io/Max-Karltun-Portfolio-Hub/
```

### If you rename the repository

Update `base` in `vite.config.js` and the two absolute URLs in `index.html` (`og:url` and the favicon path) to match the new name. If you rename it to `MaxKarltun.github.io`, set `base: '/'`.

### Custom domain (optional)

Add a `CNAME` file to `public/` containing your domain, set `base: '/'` in `vite.config.js`, and configure the domain under **Settings → Pages**.

## Design notes

- Dark theme by default, light theme via the toggle; the choice is remembered and applied before first paint (no flash).
- Responsive 1 → 2 → 3 column card grid; typography scales up on wide screens.
- Cards show a README screenshot, visible **Live site** / **GitHub repo** links, tech chips, language, stars, and last-updated time.
- Respects `prefers-reduced-motion`; all interactive elements are keyboard-accessible with visible focus rings.

## License

Portfolio source: MIT. Project screenshots and content © Max Karltun.

