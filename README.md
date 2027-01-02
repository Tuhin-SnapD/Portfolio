# Tuhin Chakrabarty: Portfolio

Live: https://tuhin.is-a.dev

The portfolio for my backend and payments work: nine projects, four full case studies, a blog, and a contact form. Next.js 15 on Netlify, in a neo-brutalist style: thick borders, offset shadows, one dark palette, no gradients and no blur.

## What is on it

- `/` the home page: intro, stack, three featured projects, contact.
- `/work` nine projects. Four have full case studies: CodeMind, Conductor, Groundline and ModelMesh, each written from the system itself rather than from its README.
- `/blog` fifty write-ups built from my public repositories, edited for plain language.
- `/about` background, PayU and Bank of America, and how to get in touch.

The terminal-styled console at https://tuhin.runs-at.dev is the other half: the same work as a command line, with a game in it. It is a separate repository (`Tuhin-SnapD.github.io`) and builds on its own.

## How it is built

- Next.js 15.5 App Router, React 19, TypeScript
- Tailwind CSS 3 with a fixed dark palette (`layout.tsx`, `forcedTheme="dark"`; there is no theme switch)
- Content lives in `src/data` as TypeScript and JSON, not a CMS: `work.ts` for the projects and case studies, `github-posts.json` for the blog
- The contact form posts through EmailJS; there is no backend of my own
- JSON-LD (Person, WebSite, breadcrumbs per page), a generated sitemap and robots, and an Open Graph image per route
- Deployed on Netlify with `@netlify/plugin-nextjs`

## Running it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build
npm run format:check
```
