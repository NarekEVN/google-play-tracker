# Rounds App Tracker

A Google Play Store app tracker that takes periodic screenshots of app pages and displays them in a timeline view.

## Stack

- **Backend** — Node.js, Express, Prisma, PostgreSQL, Playwright (scraping)
- **Frontend** — React 18, TypeScript, Vite, Tailwind CSS
- **Infrastructure** — Docker, nginx

---

## Running with Docker (recommended)

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### Steps

1. Copy the example env file and set your values:

   ```bash
   cp .env.example .env
   ```

   The defaults work out of the box for local use. At minimum set a real `POSTGRES_PASSWORD`.

2. Build and start all services:

   ```bash
   docker compose up --build
   ```

3. Open [http://localhost](http://localhost) in your browser.

The API runs migrations automatically on startup, so no manual database setup is needed.

### Stopping

```bash
docker compose down
```

To also remove the database volume:

```bash
docker compose down -v
```

---

## Running locally (without Docker)

### Prerequisites

- Node.js 20+
- PostgreSQL 16

### 1. Backend

```bash
cd backend
cp .env .env.local   # already has defaults, adjust DATABASE_URL if needed
npm install
npm run db:migrate   # runs Prisma migrations
npm run dev          # starts on http://localhost:3000
```

### 2. Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev          # starts on http://localhost:5173
```

The Vite dev server proxies `/api` requests to `localhost:3000`.

---

## Environment variables

### Root `.env` (Docker Compose variable substitution)

| Variable | Default | Description |
|---|---|---|
| `POSTGRES_USER` | `postgres` | Database user |
| `POSTGRES_PASSWORD` | — | Database password (required) |
| `POSTGRES_DB` | `app_tracker` | Database name |
| `WEB_PORT` | `80` | Host port for the web UI |

### `backend/.env` (API process)

| Variable | Default | Description |
|---|---|---|
| `NODE_ENV` | `development` | `development` or `production` |
| `PORT` | `3000` | API listen port |
| `DATABASE_URL` | — | PostgreSQL connection string |
| `SCREENSHOT_CRON` | `0 */6 * * *` | Cron schedule for automatic captures |
| `SCREENSHOT_BASE_PATH` | `./screenshots` | Directory where screenshots are saved |
| `PLAYWRIGHT_TIMEOUT_MS` | `30000` | Playwright navigation timeout |
| `POSTGRES_USER` | `postgres` | Passed to the `db` container |
| `POSTGRES_PASSWORD` | `postgres` | Passed to the `db` container |
| `POSTGRES_DB` | `app_tracker` | Passed to the `db` container |

---

## Useful commands

```bash
# View logs for a specific service
docker compose logs -f api

# Open Prisma Studio (local dev only)
cd backend && npm run db:studio

# Run linter
npm run lint

# Run formatter
npm run format
```
