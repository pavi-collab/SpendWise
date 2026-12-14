# SpendWise deployment checklist

## 1. Local development

- Install Node.js 20.19+ or 22.12+.
- In `server/`, copy `.env.example` to `.env` and set `MONGO_URI` and a private `JWT_SECRET`.
- In `client/`, copy `.env.example` to `.env`; use `VITE_API_BASE_URL=http://localhost:5001`.
- Run `npm install` and `npm run dev` in the server folder.
- In a second terminal, run `npm install` and `npm run dev` in the client folder.
- Open the Vite URL printed in the client terminal.

## 2. GitHub

- Confirm `.env` files are not staged: `git status --short`.
- Commit source code, `.env.example` files, README and `render.yaml`.
- Never commit MongoDB credentials, JWT secrets, `node_modules` or `dist`.
- Push to the intended repository only after local checks pass.

## 3. Render API Web Service

- Connect the GitHub repository to Render.
- Create a Web Service with Root Directory `server`.
- Build Command: `npm install`.
- Start Command: `npm start`.
- Add environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `NODE_ENV=production`.
- `CLIENT_ORIGIN` must be the exact deployed frontend origin, e.g. `https://your-site.onrender.com` (no trailing slash). For multiple origins, separate them with commas.
- Deploy and test `/health` and `/api`.

## 4. Render Static Site frontend

- Create a Static Site from the same GitHub repository.
- Root Directory: `client`.
- Build Command: `npm install && npm run build`.
- Publish Directory: `dist`.
- Set build environment variable `VITE_API_BASE_URL` to the Render API URL, e.g. `https://your-api.onrender.com` (no trailing slash).
- Deploy the frontend, then update the API service's `CLIENT_ORIGIN` to the exact frontend URL and redeploy the API.

## 5. Post-deployment verification

- `GET https://YOUR-API.onrender.com/health` should return JSON with `status: ok`.
- `GET https://YOUR-API.onrender.com/` should say the API is running.
- `GET https://YOUR-API.onrender.com/api` returns the assignment's public, sanitized expense document list. It omits MongoDB IDs and account IDs, but the expense titles and amounts are still public; use demo/test expenses only.
- Register a test account, sign out, and sign in again.
- Add, edit and delete a test expense; verify it remains after refresh.
- Change profile, currency, theme and budget; refresh and sign in again to verify they persist.

## Important notes

- The client only receives `VITE_API_BASE_URL`; database credentials and JWT secret belong only in the server environment.
- Currency selection changes formatting/symbols, not numeric exchange conversion. No live FX conversion is implemented.
- This project package is a clean source rebuild. The current environment could not complete npm dependency installation due to network/time limits. Vue Single File Components and backend JavaScript syntax were checked, but run the local installation/build and deployed integration checks above before submitting.
