# Royal Rides · Hyderabad

Luxury car rental single-page site (React + Vite). Home → Fleet → Car detail → Wedding-aware booking flow → Confirmation. No backend — a fully static SPA.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## Deploy to Cloudflare Pages

### Option A — Connect the Git repo (recommended, auto-deploys on push)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Pick the `Royal-Rides` repository.
3. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Save and Deploy.** Every push to `main` redeploys automatically.

### Option B — Deploy from the CLI with Wrangler

```bash
npm run deploy     # runs the build, then `wrangler pages deploy dist`
```

The first run opens a browser to authenticate with your Cloudflare account.
