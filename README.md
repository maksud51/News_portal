# MERN News Portal — Final Assignment

A full-stack news portal where users can read, write, edit, and delete news
stories. Built with the MERN stack.

```
news-portal/
├── news-portal-backend/    # Express + MongoDB REST API
└── news-portal-frontend/   # React + Vite + Tailwind + Zustand
```

## Tech stack

| Layer     | Tech                                        |
| --------- | ------------------------------------------- |
| Frontend  | React (Vite), Tailwind CSS, Zustand, Axios  |
| Backend   | Node.js, Express, MongoDB (Mongoose)        |
| Auth      | JWT + bcrypt                                |

## Quick start

**1. Backend**
```bash
cd news-portal-backend
npm install
cp .env.example .env        # fill in MONGO_URI + JWT_SECRET
npm run seed                # optional: sample news + demo user
npm run dev                 # http://localhost:5000
```

**2. Frontend** (in a second terminal)
```bash
cd news-portal-frontend
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api
npm run dev                 # http://localhost:5173
```

Demo login (after seeding): `demo@newsportal.com` / `123456`

## Assignment requirements — coverage

| # | Requirement                                         | Where |
| - | --------------------------------------------------- | ----- |
| 1 | Home page, 4–5 sections, top 6 news via API         | `Home.jsx` → `GET /api/news/top` |
| 2 | News page showing all news via API                  | `News.jsx` → `GET /api/news` |
| 3 | Single news details page via API                    | `NewsDetails.jsx` → `GET /api/news/:id` |
| 4 | Login & register with API                           | `Login.jsx` / `Register.jsx` → `/api/auth/*` |
| 5 | Registered users create & publish news              | `CreateNews.jsx` → `POST /api/news` |
| 6 | User dashboard/profile — update info via API        | `Dashboard.jsx` → `PUT /api/users/profile` |
| 7 | Users edit/delete their own news via API            | `Dashboard.jsx` + `EditNews.jsx` → `PUT`/`DELETE /api/news/:id` |
| — | Contact Us page                                     | `Contact.jsx` |
| — | Header & Footer                                     | `Header.jsx` / `Footer.jsx` |

## Deployment

- **Backend → Render** (build `npm install`, start `npm start`, add env vars).
- **Frontend → Vercel** (Vite preset, set `VITE_API_URL` to the live backend).

See each folder's own README for step-by-step deploy instructions.


