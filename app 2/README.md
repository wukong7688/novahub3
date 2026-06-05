# NovaHub - RWA Decentralized Exchange

NovaHub is a profit-backed RWA (Real-World Asset) decentralized exchange built with React, TypeScript, and Vite. Features an orange planet theme with OKX-style professional trading interface.

## Features

- **Swap** - Trade RWA tokens with real-time price data
- **Favorites** - Track your favorite RWA assets
- **Pool** - Provide liquidity and earn trading fees
- **Brokers** - Browse verified RWA brokers
- **Broker Panel** - Economic dashboard with charts and analytics
- **FAQ** - 40 comprehensive questions and answers

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Recharts for data visualization
- Spark Mesh Canvas animation
- HashRouter for static hosting

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

This project is configured with GitHub Actions for automatic deployment to GitHub Pages.

### Setup Steps

1. **Fork or push this repository to GitHub**

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Navigate to **Settings > Pages**
   - Under **Build and deployment**, select **GitHub Actions**

3. **Push to main branch:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

4. **Wait for deployment:**
   - Go to **Actions** tab in your repository
   - The workflow will automatically build and deploy
   - Once complete, your site will be live at `https://<username>.github.io/<repository-name>/`

### Manual Deployment

You can also deploy manually by pushing the `dist` folder to the `gh-pages` branch:

```bash
npm run build
npx gh-pages -d dist
```

### Important Notes

- This project uses **HashRouter** (e.g., `/#/swap`, `/#/broker-panel`) for routing, which is compatible with static hosting on GitHub Pages
- The `vite.config.ts` has `base: './'` configured for relative paths
- A `404.html` fallback is included in the `dist` folder for SPA routing support

## License

2026 NOVAHUB
