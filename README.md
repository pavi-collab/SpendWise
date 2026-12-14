# SpendWise – Personal Finance Tracker

Vue 3 + Vite frontend, Express API and MongoDB database.

## Project structure
- `client/` – Vue frontend
- `server/` – Express API and MongoDB models

## Run locally
Open two VS Code terminals.

Terminal 1:
```bash
cd server
cp .env.example .env
# Edit server/.env with your MongoDB URI and a private JWT_SECRET
npm install
npm run dev
```

Terminal 2:
```bash
cd client
cp .env.example .env
# Keep VITE_API_BASE_URL=http://localhost:5001 for local development
npm install
npm run dev
```
Open the Vite URL printed in the client terminal (normally http://localhost:5173).

## Environment variables
Server (`server/.env`): `MONGO_URI`, `JWT_SECRET`, `PORT`, `CLIENT_ORIGIN`.
Client (`client/.env`): `VITE_API_BASE_URL` only. Never put MongoDB credentials or JWT secrets in the client.

## GitHub
Commit source files, package-lock files, `.env.example` files and `render.yaml`. Do NOT commit `.env`, `node_modules`, or build output. The root `.gitignore` excludes secrets and dependencies.

## Render API deployment
Create a Web Service from the GitHub repository:
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment: `MONGO_URI` (Atlas connection string), `JWT_SECRET` (long random secret), `CLIENT_ORIGIN` (deployed frontend origin), `NODE_ENV=production`
- Health check path: `/health`

After deployment, verify `https://YOUR-API.onrender.com/health` returns `{ "status": "ok", ... }`.

## Frontend deployment
Create a Static Site from the same repository:
- Root Directory: `client`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment variable: `VITE_API_BASE_URL=https://YOUR-API.onrender.com`

Set the backend `CLIENT_ORIGIN` to the exact frontend origin, save changes, and redeploy both services if environment variables change.

## Important currency behavior
Currency preference changes the displayed currency format. It does not automatically convert existing numeric amounts using live exchange rates. If true conversion is required, use a trusted exchange-rate provider and define how historical transactions are stored.
