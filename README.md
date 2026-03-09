# Cognevo

Capture, understand, and share tribal knowledge.

## Tech Stack

- **Framework:** Next.js 15 (static export)
- **UI:** React 18, Tailwind CSS, shadcn/ui (Radix UI)
- **Language:** TypeScript
- **Icons:** Lucide React
- **Fonts:** PT Sans (Google Fonts)

## Prerequisites

- Node.js 18+
- npm

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (runs on port 9002)
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) in your browser.

## Build

```bash
npm run build
```

This generates a static site in the `out/` directory.

To preview the production build locally:

```bash
npx serve out
```

## Deploy to Cloudflare Pages

### Option A: GitHub Integration (recommended)

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Select this repository
3. Configure build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Deploy

Every push to `main` will trigger an automatic deployment.

### Option B: CLI Deploy

```bash
# Install wrangler if not already installed
npm install -g wrangler

# Authenticate with Cloudflare
export CLOUDFLARE_API_TOKEN="your-token"

# Create the project (first time only)
npx wrangler pages project create cognevo --production-branch main

# Build and deploy
npm run build
npx wrangler pages deploy out --project-name cognevo
```

### Custom Domain

1. In Cloudflare Dashboard, go to **Workers & Pages** → **cognevo** → **Custom domains**
2. Click **Set up a custom domain** and enter your domain
3. DNS is configured automatically if the domain is already on Cloudflare

## Project Structure

```
src/
├── app/              # Next.js app router pages
│   ├── page.tsx      # Home / landing page
│   ├── layout.tsx    # Root layout
│   ├── privacy/      # Privacy policy
│   └── terms/        # Terms of service
├── components/
│   ├── landing/      # Landing page sections
│   │   ├── navigation.tsx
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── team.tsx
│   │   ├── offerings.tsx
│   │   ├── industries.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   └── ui/           # shadcn/ui components
├── lib/              # Utilities
└── hooks/            # Custom React hooks
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack on port 9002 |
| `npm run build` | Build static site to `out/` |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |
