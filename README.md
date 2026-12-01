# Portfolio Frontend (React + Vite)

All content (skills, projects, texts, photo, logo, certificates) comes from the backend.
The page itself never waits for the backend: if the server is slow or down it still opens,
shows the last saved content, and retries in the background.

## Local
1. `npm install`
2. `npm run dev` (backend should run on port 5000, Vite proxies `/api`)

## Vercel
1. Push this folder as its own GitHub repo and import it in Vercel (Framework Preset: **Vite**).
2. Environment Variable: `VITE_API_URL` = your backend link (no trailing slash).
3. Deploy. Put this site's link in the backend's `CLIENT_URL` and redeploy the backend.
   (`VITE_API_URL` is read at build time: if you change it, redeploy the frontend.)
