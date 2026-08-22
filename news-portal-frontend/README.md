# News Portal — Frontend

React + Vite + Tailwind CSS + Zustand client for the MERN News Portal.

## Features / Pages

- **Home** — hero lead story, top 6 news (API), category strip, write CTA
- **News** — all news with pagination, search, and category filter (API)
- **News details** — single article (API)
- **Login / Register** — JWT auth (API)
- **Create story** — publish news (protected, API)
- **Edit story** — update your own news (protected, owner-only, API)
- **Dashboard** — update profile + list/edit/delete your own news (API)
- **Contact** — contact form
- Shared **Header** + **Footer**, protected routes, toast notifications

## Setup

1. Install:
   ```bash
   npm install
   ```
2. Create `.env` (copy `.env.example`) and point it at your backend:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
3. Run:
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:5173`.

> Make sure the backend is running first. Run `npm run seed` in the backend
> to populate sample stories, then log in with `demo@newsportal.com` / `123456`.

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deploy (Vercel — recommended for frontend)

1. Push this folder to GitHub.
2. On [Vercel](https://vercel.com) → New Project → import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output dir `dist`.
4. Add env var `VITE_API_URL` = your deployed backend URL + `/api`
   (e.g. `https://your-backend.onrender.com/api`).

`vercel.json` includes an SPA rewrite so client-side routes don't 404 on refresh.

## Tech notes

- **State:** Zustand store (`src/store/authStore.js`) persists the JWT to
  localStorage. `src/api/axios.js` attaches the token to every request and
  auto-logs-out on a 401.
- **Styling:** Tailwind CSS with a small editorial token set in
  `tailwind.config.js` (crimson brand, Playfair Display headlines, Inter body).
