# PAX — Portfolio Manager

A REST API for tracking investment assets (ativos), contributions (aportes), and currencies (moedas), with a consolidated portfolio report.

## Stack

- **Backend**: Node.js + Express + Mongoose (MongoDB)
- **Database**: MongoDB 4
- **Frontend**: React + Redux (work in progress, not included in Docker setup)

## Getting started

Requires Docker Desktop running.

```
docker-compose up --build --force-recreate
```

Backend is available at `http://localhost:5000`. MongoDB data is persisted in `./mongo/data`.

## Local development (without Docker)

Start MongoDB separately, then:

```
cd backend
npm install
npm start
```

Set `DB_HOST` to point to a non-localhost MongoDB instance. The frontend `REST_HOST` env var controls which backend it targets (defaults to `localhost:5000`).

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/ativos` | List all assets |
| GET | `/ativos/:ticker` | Get asset by ticker |
| POST | `/ativos` | Create asset |
| PATCH | `/ativos/:ticker` | Update asset fields |
| DELETE | `/ativos/:id` | Delete asset |
| GET | `/aportes` | List all contributions |
| GET | `/aportes/:id` | Get contribution by id |
| POST | `/aportes` | Record a buy/sell operation |
| DELETE | `/aportes/:id` | Delete contribution |
| GET | `/moedas` | List currencies |
| GET | `/moedas/:symbol` | Get currency by symbol (e.g. `US$`) |
| POST | `/moedas` | Create currency |
| PATCH | `/moedas/:symbol` | Update currency (e.g. update exchange rate) |
| DELETE | `/moedas/:symbol` | Delete currency |
| GET | `/consolidado` | Portfolio summary grouped by asset category |

A Postman collection covering the main routes is available at `pax-api.postman_collection.json`.

## Data model

**Ativo** — an investment asset identified by `ticker`. Holds aggregated `total` (BRL) and `qtdeCotas` (share count), updated automatically when aportes are recorded.

**Aporte** — a single buy (`Compra`) or sell (`Venda`) operation on an ativo. If `moedaUtilizada` is not `R$`, the `valorOperacaoReais` is computed from the currency's `cotacaoAtual.compra` rate.

**Moeda** — a currency with a `cotacaoAtual` object containing `compra` and `venda` rates against BRL.

**Consolidado** — computed on request from the ativos collection; returns `patrimonio_total` (BRL) and a per-category breakdown with subtotals and percentage of portfolio.
