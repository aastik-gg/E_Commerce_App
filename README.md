# Shoply — E-Commerce

An example full-stack e-commerce application (Vite + React frontend, Express + Node backend, MongoDB, Stripe). The project uses a neon UI theme on the frontend and Zustand for client state.

This README explains how to run the app locally, environment variables, common troubleshooting steps, and deployment notes (Render).

---

## Contents

- Overview
- Tech stack
- Local setup (backend + frontend)
- Available scripts
- Environment variables
- Stripe / Checkout notes
- Deployment notes (Render)
- Troubleshooting
- Contributing
- License

---

## Overview

This repository contains a monorepo-style e-commerce app:

- `/backend` — Express server, REST API, authentication, cart, products, Stripe payment integration.
- `/frontend` — Vite + React app. Uses Tailwind CSS, Zustand, framer-motion, and other UI libs.

API base path: `/api` (e.g., `GET /api/products`).

---

## Tech stack

- Frontend: React (Vite), Tailwind CSS, Zustand, React Router
- Backend: Node.js, Express, Mongoose (MongoDB), Stripe, Cloudinary
- Other: dotenv, cookie-parser, react-hot-toast

---

## Prerequisites

- Node.js 18+ (tested with 18..22)
- npm
- MongoDB instance (local or hosted)
- Stripe account + test API keys (for checkout)

---

## Local setup

Clone the repo and install dependencies:

```bash
git clone <repo-url>
cd E_commerce
# install root dev deps (nodemon used by backend dev)
npm install

# install frontend deps (workspace local)
cd frontend
npm install
cd ..
```

### Development servers

Start backend (with nodemon) and frontend dev server in separate terminals:

```bash
# terminal 1 (backend)
cd backend
npm run dev

# terminal 2 (frontend)
cd frontend
npm run dev
```

- Backend default port: `5000` (set via `PORT` env var)
- Frontend (Vite) default port: `5173`

The frontend is configured to proxy API calls via absolute baseURL using the axios instance. The backend sets up static serving when `NODE_ENV=production`.

### Run production build locally

From repo root, build the frontend and start the backend in production mode:

```bash
# builds frontend and installs deps in frontend if missing
npm run build

# then run server
NODE_ENV=production npm start
```

Open the URL shown in the backend logs (usually `http://localhost:5000`).

---

## Environment variables

Create a `.env` file in the `backend` folder (do NOT commit) or set variables in your hosting environment. Required variables include:

- `MONGODB_URI` — MongoDB connection string.
- `JWT_SECRET` — secret for signing JWT tokens.
- `CLIENT_URL` — frontend origin (e.g., `http://localhost:5173`). Used to build Stripe redirect URLs.
- `STRIPE_SECRET_KEY` — your Stripe secret key.
- `NODE_ENV` — `development` or `production`.
- `PORT` (optional) — backend port (default 5000).

Example (backend/.env):

```
MONGODB_URI=mongodb://localhost:27017/shoply
JWT_SECRET=supersecret
CLIENT_URL=http://localhost:5173
STRIPE_SECRET_KEY=sk_test_...
NODE_ENV=development
PORT=5000
```

---

## Available scripts

At repository root (monorepo entry):

- `npm run dev` — runs backend dev (nodemon) reading `backend/server.js`.
- `npm start` — runs `node backend/server.js` (production start).
- `npm run build` — installs frontend deps and builds the frontend (produces `frontend/dist`).

In the frontend folder:

- `npm run dev` — start Vite dev server.
- `npm run build` — build the frontend for production.

In the backend folder:

- `npm run dev` — start backend with nodemon (if configured in `backend/package.json`).

---

## Stripe / Checkout notes

- Backend creates Stripe Checkout Sessions and sets `success_url` to `${CLIENT_URL}/purchase-success?session_id={CHECKOUT_SESSION_ID}`. The client reads `session_id` and calls the backend endpoint `/api/payments/checkout-success` to validate the session and create an order.
- After a successful checkout the backend clears the user's `cartItems` so that subsequent reloads show an empty cart.
- For production reliability, consider adding a Stripe webhook (recommended) to handle `checkout.session.completed` server-side rather than relying on client redirects alone.

---

## Deployment (Render)

If deploying to Render (or similar PaaS), recommended settings:

- Build Command: `npm run build`
- Start Command: `npm start` (or `node backend/server.js`, but `npm start` uses the package.json script)
- Environment: set the required env vars listed above in the Render service dashboard.
- Ensure `NODE_ENV=production` for serving static frontend files from `frontend/dist`.

Notes:
- This repo registers a production static catch-all route for client-side routing. If you hit errors with path parsing on startup, the server uses a regex for the catch-all to avoid path-to-regexp issues.

---

## Troubleshooting

Common problems and fixes:

- "Invalid hook call" or duplicate React instances:
  - Make sure frontend deps are installed in the `frontend` directory and that you don't have conflicting React copies installed at the repo root. Run `cd frontend && npm ls react react-dom` to inspect versions.

- Frontend not served in production:
  - Ensure `npm run build` completed and `frontend/dist/index.html` exists. Also set `NODE_ENV=production` so the backend serves static files.

- Cart repopulates after checkout reload:
  - The app now clears server-side cart on successful checkout. If you still see old items, confirm the backend `checkout-success` endpoint ran and returned success. If you use Stripe webhooks, ensure they are configured for production.

- Render deploy errors about `run` or path-to-regexp:
  - Start command must be `npm start` or `node backend/server.js`. A misconfigured Start Command like `run start` triggers `node run start` which fails.
  - If you saw a `PathError` during startup related to `*` route, the project uses a regex route for the SPA catch-all; redeploy after changes.

---

## Contributing

- Please open issues or PRs. Follow conventional commits if possible and keep UI changes isolated from backend logic unless required.

---

## License

MIT

---

