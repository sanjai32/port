# Sanjai Kumar: developer portfolio

A single-page portfolio built with React 18, Vite 5, Tailwind CSS 3, Framer Motion and Lucide icons.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in dist/
npm run preview
```

## Editing content

| What | Where |
| --- | --- |
| Profile, links, experience, projects, skills, learning | `src/data/portfolioData.js` |
| Case studies | `src/data/caseStudies.js` |
| Joining date (experience is calculated from it) | `src/data/tenure.js` |
| Resume | `public/resume.pdf` |
| Colours and page width | `tailwind.config.js` |
| Project screenshots | `src/assets/projects/` |

A project can have optional `repo`, `demo` and `shots` fields. Without `shots`, its card shows the `flow` steps instead. Without `repo`, it says the source code is private. To add a screenshot, save it in `src/assets/projects/` (about 1440 px wide, 16:10), import it at the top of `portfolioData.js` and add it to `shots`.

## Site address

The canonical link, Open Graph tags, `robots.txt` and `sitemap.xml` need the public address. It is set at build time (see `vite.config.js`):

- **On Vercel:** detected automatically from the project's production domain. Nothing to do.
- **Elsewhere:** build with `SITE_URL=https://your-domain npm run build`.

Without either, the address-dependent tags are left out.

## Deploying

Push this folder to its own repository and import it in Vercel. Vite is detected automatically: build command `npm run build`, output directory `dist`.
