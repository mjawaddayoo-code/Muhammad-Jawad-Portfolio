# Portfolio Frontend (React + Vite)

## Local
1. `npm install`
2. `npm run dev` (needs the backend running on port 5000; Vite proxies `/api`)

## Vercel
1. Push this folder as its own GitHub repo, import it in Vercel (Framework: Vite).
2. Add Environment Variable `VITE_API_URL` = your backend link (no trailing slash).
3. Deploy. If you change `VITE_API_URL` later, redeploy.
4. Put this site's link in the backend's `CLIENT_URL` and redeploy the backend.
