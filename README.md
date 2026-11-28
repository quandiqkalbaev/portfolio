# Quandiq Kalbaev — portfolio

Personal site: https://quandiq.netlify.app

Built with React, TypeScript, SCSS and Vite.

## Run locally

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production build in dist/
```

## Where to edit

- `src/data.ts` — all text: name, roles, experience, skills, education, languages, social links.
- `src/components/` — one component per section (Sidebar, About, Experience, Skills).
- `src/App.tsx` — section list and order. To add a section, create a component with a matching `id` and add it to `sections`.
- `src/styles.scss` — colours and fonts are variables at the top.

## Deploy

Netlify: build command `npm run build`, publish directory `dist`.
