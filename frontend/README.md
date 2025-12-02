### Quizler Frontend (Angular)

This is a lightweight Angular 18 (standalone components) frontend for the Quizler API.

#### Prerequisites
- Node.js 18+

#### Setup
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Start the dev server (port 4200):
   ```bash
   npm start
   ```
   This uses `proxy.conf.json` so API requests to `/api/...` are forwarded to `http://localhost:3000`.

#### Available Scripts
- `npm start` — start dev server with live reload and proxy
- `npm run build` — production build to `dist/quizler-frontend`
- `npm test` — run unit tests (Karma/Jasmine)

#### API Base URL
The app reads `apiBaseUrl` from environment files:
- `src/environments/environment.ts` → `/api` (for dev with proxy)
- `src/environments/environment.prod.ts` → `/api`

Backend endpoints expected:
- `GET /questions` — list questions
- `GET /options/:id` — list options for a question
- `POST /question` — create a new question with options (note: singular path per current backend)

If you change the backend to mount under `/api`, you can update or remove the proxy accordingly.

#### Notes
- Data is stored in-memory in the backend; restarting the server resets created questions/options.
- This frontend uses Angular standalone components and minimal styling—customize as needed.
