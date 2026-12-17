# Dealistan

Dealistan (Dealistaan) is a classified ads marketplace built with Node.js, Express, MongoDB and React, with real-time buyer and seller chat, favorites, Google sign-in and an admin portal.

## Overview

Dealistan is a monorepo with two deployable apps:

- `backend/` is an Express REST API backed by MongoDB (Mongoose), with a Socket.IO server for real-time messaging.
- `frontend/` is a React single-page app (Create React App, Tailwind CSS) that talks to the API.

Users post product listings, browse and search other listings, save favorites and message sellers. Admins manage users, products and categories from a separate admin area.

## Features

- Email and password registration with OTP email verification, login, password change, forgot and reset password
- Google sign-in
- Roles: `user` and `admin` (admin-only routes are protected by an `isAdmin` middleware)
- Product listings: create, edit, delete, search, mark as sold, list by seller; condition (`new`, `used`, `refurbished`), geo-located location and a status of `pending`, `approved`, `rejected` or `sold`
- Product categories managed by admins
- Image upload (single and multiple, up to 10) to Firebase Storage, with image deletion
- Favorites: add, remove, toggle, list, recent, count and bulk status check
- Messaging between buyers and sellers, per product, with unread counts and conversations
- Real-time chat over Socket.IO: send message, mark as read, typing indicators and online presence
- Listing report model (`Report`) in the database layer
- Admin pages: dashboard, users, products and categories
- Light and dark theme, page transitions and error boundaries on the frontend
- Sample data seeding script

## Tech stack

Backend: Node.js (ES modules), Express 4, Mongoose 8 (MongoDB), Socket.IO 4, JSON Web Tokens, bcryptjs, Multer, Firebase Admin (storage), google-auth-library, Nodemailer, serverless-http.

Frontend: React 18, React Router 6, Tailwind CSS 3, TanStack React Query 4, Axios, Socket.IO client, Firebase, `@react-oauth/google`, Framer Motion, React Hook Form, Chart.js, React Hot Toast.

Deployment: Vercel (both apps have a `vercel.json`).

## Project structure

```
backend/
  index.js              Server entry point (local server, loads .env in development)
  app.js                Express app and HTTP/Socket.IO server setup
  api/index.js          Vercel serverless entry
  scripts/              Sample data seeding script
  src/
    init/               Database connection and route registration
    config/             Environment configuration
    mvc/
      routes/           Route definitions per module
      controllers/      Request handlers
      services/         Business logic
      models/           Mongoose models (User, Product, Category, Message, Favorite, Report)
      database/         Data access helpers
      middlewares/      Auth, admin check, upload, DB connection, validation
    websocket/          Socket.IO server and event handlers
    services/           Firebase, email, Google auth, uploads, image cleanup
    global/             Firebase Admin and mailer setup
frontend/
  public/               Static assets and HTML template
  src/
    pages/              Route pages (auth, product, category, message, favorite, user, dashboard, admin)
    components/         UI, layout, forms, product, auth and common components
    context/            Auth, admin auth, app, socket and theme contexts
    hooks/              Reusable hooks (API, auth, favorites, location, errors)
    services/           API clients for each backend module
    utils/              Firebase config, security and error helpers
```

## Prerequisites

- Node.js and npm
- A MongoDB database
- A Firebase project with Storage (for image uploads)
- A Google OAuth client ID (for Google sign-in)
- An SMTP account (optional, for OTP and password reset emails)

## Setup and installation

```bash
git clone https://github.com/mudassirabbas444/Dealistan.git
cd Dealistan

cd backend
cp .env.example .env
npm install

cd ../frontend
cp .env.example .env
npm install
```

### Backend environment variables (`backend/.env`)

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | Runtime environment (`development` loads `.env` automatically) |
| `PORT` | Port for the API server (defaults to 5000) |
| `MONGO_URI` | MongoDB connection string (`MONGODB_URI` is also accepted) |
| `JWT_KEY` | Secret used to sign JSON Web Tokens (`JWT_SECRET` is also accepted) |
| `FRONTEND_URL` | Public URL of the frontend |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID used to verify Google sign-in |
| `FIREBASE_SERVICE_ACCOUNT` | Firebase service account credentials as JSON, used by Firebase Admin |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_CLIENT_EMAIL` | Firebase service account client email |
| `FIREBASE_PRIVATE_KEY` | Firebase service account private key |
| `FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket for uploaded images |
| `STORAGEBUCKET` | Alternate name for the storage bucket |

The code also reads optional email settings: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `SMTP_FROM`.

### Frontend environment variables (`frontend/.env`)

| Variable | Purpose |
| --- | --- |
| `REACT_APP_API_URL` | Base URL of the backend API |
| `REACT_APP_API_TIMEOUT` | API request timeout |
| `REACT_APP_GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `REACT_APP_NAME` | Application name |
| `REACT_APP_VERSION` | Application version |
| `REACT_APP_DESCRIPTION` | Application description |
| `REACT_APP_ENV` | Environment label |
| `FIREBASEAPIKEY` | Firebase web API key |
| `AUTHDOMAIN` | Firebase auth domain |
| `PROJECTID` | Firebase project ID |
| `STORAGEBUCKET` | Firebase Storage bucket |
| `MESSAGINGSENDERID` | Firebase messaging sender ID |
| `APPID` | Firebase app ID |
| `MEASUREMENTID` | Firebase measurement ID |

## Running locally

Backend (starts on port 5000 unless `PORT` is set):

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm start
```

Note: the frontend `start` script uses Windows `set` syntax to define `REACT_APP_GOOGLE_CLIENT_ID` and `REACT_APP_API_URL=http://localhost:5000/api`. On macOS or Linux, run `npx react-scripts start` with those variables set in `frontend/.env` instead.

Seed sample data (users, categories and products) into your database:

```bash
cd backend
npm run seed
```

Check the script before running it, and make sure it points at the database you intend to seed.

### Available scripts

Backend: `npm start`, `npm run dev`, `npm run seed`.
Frontend: `npm start`, `npm run build`, `npm test`, `npm run lint`, `npm run lint:fix`.

## Build and deploy

Both apps include a `vercel.json`.

- `backend/vercel.json` builds `index.js` with `@vercel/node` and routes all requests to it. Set the backend environment variables in the Vercel project settings.
- `frontend/vercel.json` builds the React app as a static build (`build` output directory), serves `index.html` for all routes and caches static assets. The `vercel-build` script runs `CI=false npm run build`.

Create the production frontend bundle locally with:

```bash
cd frontend
npm run build
```

## API overview

All routes are served under `/api`. Most routes require a JWT (`auth` middleware); routes marked admin also require the `admin` role.

| Prefix | Main routes |
| --- | --- |
| `/api/users` | `POST /register`, `POST /login`, `POST /verify-otp`, `POST /resend-otp`, `POST /google-auth`, `POST /forgot-password`, `POST /reset-password`, `GET /profile`, `PUT /update-profile`, `PUT /change-password`, `GET /` (admin), `DELETE /delete-user` (admin) |
| `/api/products` | `POST /add-product`, `GET /`, `GET /get-product`, `GET /get-products-by-seller`, `GET /search-products`, `PUT /update-product`, `DELETE /delete-product`, `PATCH /mark-sold` |
| `/api/categories` | `GET /`, `GET /get-category`, `POST /add-category` (admin), `PUT /update-category` (admin), `DELETE /delete-category` (admin) |
| `/api/messages` | `POST /send-message`, `GET /get-messages-between-users`, `GET /get-messages-by-product`, `GET /get-conversations`, `GET /get-unread-count`, `PATCH /mark-as-read`, `DELETE /delete-message` |
| `/api/favorites` | `GET /`, `GET /recent`, `GET /count`, `POST /add/:productId`, `DELETE /remove/:productId`, `PATCH /toggle/:productId`, `GET /check/:productId`, `POST /check-multiple`, `DELETE /clear` |
| `/api/upload` | `POST /single`, `POST /multiple`, `DELETE /:fileName` |

Real-time messaging uses Socket.IO on the same server with the events `send_message`, `mark_as_read`, `typing_start`, `typing_stop` and `user_online`.

## License

The backend `package.json` declares the ISC license. No separate license file is included in the repository.
