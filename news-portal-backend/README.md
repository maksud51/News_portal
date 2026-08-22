# News Portal — Backend API

Express + MongoDB REST API for the MERN News Portal.

## Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- JWT authentication + bcrypt password hashing

## Setup (local)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file (copy from `.env.example`):
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/newsportal
   JWT_SECRET=some_long_random_secret
   NODE_ENV=development
   ```
   Get a free MongoDB URI from [MongoDB Atlas](https://www.mongodb.com/atlas).
3. (Optional) Seed sample news so the home page isn't empty:
   ```bash
   npm run seed
   ```
   This creates a demo author → `demo@newsportal.com` / `123456`
4. Run the server:
   ```bash
   npm run dev     # with nodemon
   # or
   npm start
   ```

Server runs on `http://localhost:5000`.

## API Endpoints

### Auth
| Method | Route                | Access  | Description        |
| ------ | -------------------- | ------- | ------------------ |
| POST   | `/api/auth/register` | Public  | Register new user  |
| POST   | `/api/auth/login`    | Public  | Login, returns JWT |
| GET    | `/api/auth/me`       | Private | Get current user   |

### User
| Method | Route                 | Access  | Description         |
| ------ | --------------------- | ------- | ------------------- |
| PUT    | `/api/users/profile`  | Private | Update own profile  |

### News
| Method | Route            | Access  | Description                      |
| ------ | ---------------- | ------- | -------------------------------- |
| GET    | `/api/news/top`  | Public  | Top 6 latest (home section)      |
| GET    | `/api/news`      | Public  | All news (paginated + search)    |
| GET    | `/api/news/my`   | Private | Logged-in user's own news        |
| GET    | `/api/news/:id`  | Public  | Single news details              |
| POST   | `/api/news`      | Private | Create news                      |
| PUT    | `/api/news/:id`  | Private | Update own news (owner only)     |
| DELETE | `/api/news/:id`  | Private | Delete own news (owner only)     |

**Query params for `GET /api/news`:** `?page=1&limit=9&search=text&category=Sports`

### Auth header for private routes
```
Authorization: Bearer <token>
```

## Deployment (Render — recommended for backend)

1. Push this folder to GitHub.
2. On [Render](https://render.com) → New → Web Service → connect the repo.
3. Build command: `npm install` · Start command: `npm start`
4. Add environment variables (`MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`).

> Vercel also works (`vercel.json` included), but Render is simpler for a
> long-running Express server.
