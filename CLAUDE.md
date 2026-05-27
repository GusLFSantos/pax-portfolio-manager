# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A financial portfolio tracker (PAX) built on top of a Node.js + React petclinic template. The app manages **ativos** (investment assets), **aportes** (contributions/trades), and **moedas** (currencies), with a **consolidado** (consolidated report) endpoint that aggregates portfolio totals by category.

The codebase is mid-migration: original petclinic entities (vets, pets, visits) still exist alongside the new financial domain. The frontend is partially updated — the `ativos` reducer exists but is not yet wired into the root reducer.

## Running the App

**Full stack (Docker):**
```
docker-compose up --build --force-recreate --no-deps
```
Note: the `web` (frontend) service is currently commented out in `docker-compose.yml`. Only `db` (MongoDB) and `rest` (backend) run via Docker.

**Backend only (local):**
```
cd backend
npm install
npm start     # runs nodemon app.js, auto-reloads on change
```
Backend listens on port 5000. Set `DB_HOST` env var to point to a non-localhost MongoDB.

**Frontend only (local):**
```
cd frontend
npm install
npm start     # webpack-dev-server, hot reload
```
Frontend listens on port 8080. Set `REST_HOST` env var to point to a non-localhost backend.

**Build frontend for production:**
```
cd frontend
npm run build
```

## Architecture

### Backend (`backend/`)

- **Entry point**: `app.js` — loads models, routes, connects to MongoDB with retry logic, starts Express on port 5000.
- **Config**: `config/keys.js` switches between `keys_dev.js` and `keys_prod.js` based on `NODE_ENV`. Dev uses `mongodb://localhost/petclinic` (or `DB_HOST`).
- **Models** (`models/`): Mongoose schemas. `Ativo` (asset) embeds an array of `Aporte` ObjectId refs. `Aporte` has a back-reference to its `Ativo`.
- **Routes** (`routes/`): Standard Express routers mounted with `cors()` per-route (intended to be removed for production).
  - `/ativos` — CRUD for assets, keyed by `ticker`
  - `/aportes` — CRUD for individual trades/contributions
  - `/moedas` — currency reference data
  - `/consolidado` — read-only aggregate: sums `ativo.total` per `type.name`, returns `patrimonio_total` and per-category `subtotal`/`porcentagem`
- **DB seed**: `config/prepopulate_db.js` — called on startup but all seeding logic is commented out; safe to use as a template for re-enabling seeds.

### Frontend (`frontend/src/`)

- **Entry**: `index.js` — Redux `Provider` wrapping the app, using `redux-promise` middleware.
- **Store** (`reducers/index.js`): combines `vets`, `pets`, `visitRequest`, `selectedVet`, `selectedPet`. The `ativos` reducer (`reducers/ativos.js`) is **not yet added** to the root reducer.
- **Actions** (`actions/index.js`): axios calls to the backend. API base URL is built from `REST_HOST` env var (defaults to `localhost:5000`).
- **Main layout** (`components/main-layout.js`): renders `Navbar` → `VisitBanner` → `AtivosList`.
- **UI library**: reactstrap (Bootstrap 4) + material-ui.

## Key Domain Concepts

| Term | Meaning |
|------|---------|
| Ativo | Investment asset (stock, ETF, FII, etc.) identified by `ticker` |
| Aporte | A buy/sell operation on an ativo — has `quantidade`, `valorOperacao`, `moedaUtilizada` |
| Moeda | Currency (e.g., `R$`, `US$`) used in aportes |
| Consolidado | Derived report — no DB collection, computed from ativos at request time |
| `type` | Category object on Ativo (e.g., `{ name: "Ações" }`) — used for grouping in consolidado |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/ativos` | All assets with populated aportes |
| GET | `/ativos/:ticker` | Single asset by ticker |
| POST | `/ativos` | Create asset (409 if ticker exists) |
| PATCH | `/ativos/:ticker` | Partial update |
| DELETE | `/ativos/:id` | Delete by MongoDB `_id` |
| GET | `/consolidado` | Portfolio summary by category |
| GET/POST/DELETE | `/aportes` | Contribution CRUD |
| GET/POST/DELETE | `/moedas` | Currency CRUD |
