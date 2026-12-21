# Studio Vitamin-D

Shared frontend foundation for the Studio Vitamin-D site rebuild.

## Start development

```bash
npm install
npm run dev
```

## Shared layout contract

`main` owns the reusable site chrome:

- `src/components/Header.jsx` — desktop navigation and mobile menu
- `src/components/Footer.jsx` — link footer and contact panel
- `src/components/PageContainer.jsx` — responsive canvas for individual pages
- `src/components/SiteLayout.jsx` — composes all shared elements

Create page-specific sections as children of `SiteLayout` (or inside a route once routing is added). Avoid editing the shared header or footer in feature branches unless the change is intentional for the whole website.

## Branch workflow

Before beginning a page on `dev-1` or `dev-2`:

```bash
git switch dev-1 # or dev-2
git pull origin main
```

When the page is ready, merge the branch into `main` through a pull request.
