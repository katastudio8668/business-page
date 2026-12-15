# Tài Trần — Digital Product Engineer

Personal portfolio and software-engineering studio site built with Next.js App Router, React, TypeScript and CSS.

This repository follows the applicable KATA Rental engineering conventions (layered modules, simple dependency boundaries, strict checks, progress logging). It is a public static portfolio, not the KATA Rental business application.

## Getting started

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run typecheck
npm run build
npm run test
```

## Deployment

Import this GitHub repository into Vercel (Next.js framework; root directory `./`). Set `NEXT_PUBLIC_SITE_URL` to the production HTTPS URL. No secrets are required for the public portfolio.

## Status

Initial implementation in progress. See `progress/implementation.md` for verified checks and unresolved tasks. Performance target: 100 across Lighthouse categories (not guaranteed until live mobile/desktop audits).
