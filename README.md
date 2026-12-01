# Gabriel Sabanai — Professional Site

Personal portfolio built with **Next.js (App Router) + TypeScript** and plain **CSS Modules** (no Tailwind).

- Bilingual (EN / PT-BR) with a header toggle, remembered in `localStorage`
- Light / dark mode (follows the system by default, no flash on load)
- Pastel orange palette, responsive down to 320px

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Editing content

All text lives in `src/content/content.ts` (one object per language).
Photo: `public/profile.jpg` · CV download: `public/cv-gabriel-sabanai.pdf`.
Colors: CSS variables at the top of `src/app/globals.css`.
