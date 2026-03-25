# ZUI React Integration Test

A test/example project demonstrating how to integrate [ZUI](https://github.com/mrmartineau/zui) — a CSS-first UI library — into a basic React + TypeScript + Vite application.

## What this demonstrates

- ZUI component usage in a React project
- Custom theme override using ZUI's CSS custom properties, with a **mauve** base theme and **rose** accent color

## Setup

```bash
npm install
npm run dev
```

## Theme customisation

The default ZUI theme has been overridden in `src/index.css` using CSS custom properties:

```css
:root {
  /* Theme — mauve */
  --color-theme: light-dark(var(--color-taupe-600), var(--color-taupe-400));
  --color-background: light-dark(var(--color-taupe-50), var(--color-taupe-950));
  --color-surface: light-dark(var(--color-taupe-100), var(--color-taupe-900));
  --color-border: light-dark(var(--color-taupe-200), var(--color-taupe-800));
  --color-text: light-dark(var(--color-taupe-800), var(--color-taupe-200));

  /* Accent — rose */
  --color-accent: light-dark(var(--color-rose-600), var(--color-rose-400));
}
```

Both light and dark modes are supported via CSS `light-dark()`.
