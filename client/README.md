# SpendWise Client

## Local setup
1. Copy `.env.example` to `.env`.
2. Set `VITE_API_BASE_URL=http://localhost:5001` for local backend development.
3. Run `npm install` and `npm run dev`.
4. For a deployed backend, set the variable to its Render URL (without a trailing slash), then rebuild/redeploy the frontend.

## Production build
`npm run build`

Deploy this folder as a static site. Build command: `npm install && npm run build`. Publish directory: `dist`. Add `VITE_API_BASE_URL` as a build-time environment variable in the static-site host.
