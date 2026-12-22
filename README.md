This is a static Next.js portfolio.

## Getting Started

Install dependencies and run the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static export

Create the deployable static files:

```bash
npm run build
```

The output is written to `out/`. Set `SITE_URL` to the production origin and optional base path before building so canonical URLs, Open Graph metadata, robots, and the sitemap use the correct address:

```bash
SITE_URL=https://example.com npm run build
```

The Vercel configuration in `vercel.json` applies the security headers. If another static host is used, copy those headers into that host's edge configuration.
