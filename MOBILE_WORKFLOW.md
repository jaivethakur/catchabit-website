# Mobile & Zero-Laptop Deployment Guide (`catchabit-website`)

Edit copy, HTML, guides, or calculator logic straight from your phone (`GitHub Mobile` app or `github.com`) and ship automatically to `https://catchabit.in/`.

## 1. Edit & Ship from Your Phone
1. Open `jaivethakur/catchabit-website` in **GitHub Mobile** or mobile browser (`github.com`).
2. Tap any file (e.g. `index.html`, `guides/*.html`, `src/main.js`, `public/llms.txt`) and tap **Edit (pencil icon)**.
3. Tap **Commit changes** directly to `main` (or open a branch + PR and merge to `main`).
4. GitHub Actions automatically runs `npm ci && npm run build` and deploys the Cloudflare Worker + static `dist/` assets to `catchabit.in`.

## 2. One-Time Cloudflare CI/CD Secret Setup
In GitHub (`Settings -> Secrets and variables -> Actions -> Repository secrets`):
- **`CLOUDFLARE_API_TOKEN`** *(Required for auto-deploy)*: Cloudflare Dashboard -> Profile -> API Tokens -> **Edit Cloudflare Workers** template (include Zone `catchabit.in` Workers Routes Edit + Workers Scripts Edit).
- **`CLOUDFLARE_ACCOUNT_ID`** *(Optional)*: `5e62a8da1908d71021dd1352d099c1a6` (workflow defaults to this if unset).

*(Without `CLOUDFLARE_API_TOKEN`, CI still builds `dist/` cleanly and stays green with a notice.)*

## 3. Optional Alternative: Native Cloudflare Workers Git Integration
In **Cloudflare Dashboard -> Workers & Pages -> `catchabit-website` -> Settings -> Build**: connect `jaivethakur/catchabit-website` (`main`, Build command: `npm run build`, Deploy command: `npx wrangler deploy`).
