# Dealistan

Monorepo for the Dealistan backend (Node.js API) and frontend (React).

## Layout

- `backend/` Express API (`npm start`, `npm run dev`), deployed on Vercel
- `frontend/` React app (`npm start`, `npm run build`), deployed on Vercel

## Setup

```bash
cd backend && cp .env.example .env && npm install && npm run dev
cd frontend && cp .env.example .env && npm install && npm start
```

Fill in the values in each `.env` (Firebase, MongoDB, JWT, Google client id). The `.env` files are not committed.
