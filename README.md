### Quizler Backend API Service

A minimal Express.js backend API scaffold for Quizler.

#### Features
- Express app with security headers (`helmet`), CORS, request logging (`morgan`)
- Health check endpoint: `GET /health`
- Centralized error handling and 404 handler
- Environment-based configuration via `dotenv`
- Nodemon for local development

#### Getting Started (Backend)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create an environment file:
   ```bash
   cp .env.example .env
   ```
   Adjust values in `.env` as needed.
3. Start in development (auto-restart on changes):
   ```bash
   npm run dev
   ```
4. Start in production mode:
   ```bash
   npm start
   ```

The server runs by default on `http://localhost:3000`.

#### API
- `GET /` → Basic service info
- `GET /health` → Health status `{ status: 'ok', uptime: <seconds> }`

#### Project Structure
```
src/
  config/
    index.js          # Loads env vars and exposes config
  middleware/
    errors.js         # 404 and error handlers
  routes/
    index.js          # Root router
    health.js         # Health route
  app.js              # Express app setup
  server.js           # HTTP server entrypoint
```

#### Configuration
Environment variables (see `.env.example`):
- `PORT` (default: 3000)
- `NODE_ENV` (default: development)

#### Scripts
- `npm run dev` → start with nodemon
- `npm start` → start server

#### Frontend (Angular)
A minimal Angular 18 app is available in the `frontend/` directory.

Quick start:
```bash
cd frontend
npm install
npm start
```

- The dev server runs at `http://localhost:4200`.
- A proxy forwards `/api/*` to `http://localhost:3000/*`, so the Angular app can call the backend without CORS.
- Implemented pages:
  - Questions list (fetches `GET /questions` and shows options via `GET /options/:id`)
  - Create question form (posts to `POST /question`)

Build frontend for production:
```bash
cd frontend
npm run build
```

#### Notes
- No database is configured yet; backend uses in-memory arrays.
- Add your own routes under `src/routes` and mount them in `src/routes/index.js`.
- Adjust the Angular API base URL in `frontend/src/environments` as needed.
