# Roberto Zapata · Portfolio

Personal site of Roberto Zapata, senior frontend engineer. English and Spanish, with a case study of [Doit](https://app.doitapp.co).

## Stack

- Next.js 16 (App Router, React Server Components), React 19, TypeScript strict
- Plain CSS with design tokens in `src/app/globals.css`. No UI library and no client-side JavaScript of its own
- Statically generated: `/en`, `/es`, `/en/doit`, `/es/doit`
- Vitest and Testing Library for unit tests, Playwright and axe for end-to-end and accessibility

## Structure

```
src/
  app/[lang]/        layout, home, Doit case study, Open Graph image
  app/               sitemap, robots, icon, global styles
  components/        HomeView, DoitView, SiteHeader, SiteFooter, Contact
  content/           en.ts and es.ts share one typed Content shape
e2e/                 Playwright specs
```

All copy lives in `src/content`. A test fails if the two languages drift apart in structure or numbers.

## Commands

```bash
npm run dev         # http://localhost:3000
npm run lint
npm run typecheck
npm test            # unit tests
npm run build
npm run test:e2e    # needs a build; PW_CHANNEL=chrome uses your installed Chrome
```
