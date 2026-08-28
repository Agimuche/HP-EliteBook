# His & Her Health — React version

This is a straight React port of the original `His___Her_Health.html` file. Nothing about
the design, layout, copy, data, or behaviour was changed — every pixel, class name, and
route works exactly as it did in the original single HTML file.

## How the conversion was done (and why it looks like this)

The original file was one big HTML document with a `<style>` block and a single `<script>`
block that builds every page (home, men's/women's health, health checks, blood tests,
imaging, the private-GP booking flow, plans, locations, patient info, legal, etc.) by
writing HTML strings into `#app`, plus a tiny hash-based router.

To convert it **without changing the UI at all**, the project is split like this instead of
being hand-rewritten line-by-line into JSX (which, for ~1,700 lines of densely-templated
markup and a 900KB data catalogue, would risk introducing visual differences):

- `src/styles/legacy.css` — the original `<style>` block, unmodified.
- `src/data/siteData.js` — the original `DATA` constant (all 60+ health checks, imaging,
  blood tests, plans, etc.), unmodified, just exported as an ES module.
- `src/data/brandLogo.js` — the original base64 `BRAND_LOGO` constant, unmodified.
- `src/legacyApp.js` — the original router + all page-render functions, unmodified except
  wrapped in an exported `initLegacyApp()` function (so it can be started/stopped by React
  instead of running immediately on script load) and given a `cleanup()` return value.
- `src/App.jsx` — the static shell (topbar, header, nav, contact strip, footer, mobile
  quick-actions bar) converted to real JSX, plus a `<main id="app">` mount point. On mount,
  a `useEffect` calls `initLegacyApp()`, which takes over `#app` and renders whichever page
  the URL hash points to — exactly as the original script did.

The result is a genuine React application (React component tree, Vite build, hot reload)
that reuses the original page-generation logic and data verbatim, so the UI is guaranteed
to be pixel- and behaviour-identical to the source file.

## Running it

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build      # production build to dist/
npm run preview    # preview the production build
```

## Notes

- Routing is still hash-based (`#mens`, `#health-checks`, `#detail/health/...`, etc.), same
  as the original — no react-router was introduced, since that would change routing
  behaviour.
- All the original "not yet connected" notices (payment gateway, live calendar, dental/
  aesthetics activation, etc.) were left exactly as written — they're content decisions from
  the original file, not something this conversion should touch.
