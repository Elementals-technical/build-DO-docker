# Simple React + Node.js with Docker

## Run with Docker
```bash
docker compose up --build
# Open: http://localhost:3000
```

- Frontend (React + Vite) served by Nginx on port 3000
- Backend (Node.js + Express) on port 5000
- Nginx proxies `/api/*` to the backend

## Local dev (optional)
Frontend:
```bash
cd frontend
npm install
npm run dev
```

Backend:
```bash
cd backend
npm install
npm run dev
```
