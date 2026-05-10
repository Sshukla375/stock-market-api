# Stock Market REST API

A RESTful API for managing stock market data, built with Node.js, Express, and SQLite. Features JWT authentication and Docker containerization.

## Tech Stack
- Node.js + Express
- SQLite
- JWT Authentication
- Docker

## Features
- Full CRUD operations for stocks and trades
- JWT-based authentication (register, login, protected routes)
- Dockerized for easy deployment

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Register a new user |
| POST | /auth/login | Login and receive JWT token |

### Stocks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/stocks | Get all stocks |
| GET | /api/stocks/:symbol | Get stock by symbol |
| POST | /api/stocks | Add a new stock |
| PUT | /api/stocks/:symbol | Update stock price |
| DELETE | /api/stocks/:symbol | Delete a stock (requires JWT) |

### Trades
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/trades | Get all trades |
| POST | /api/trades | Record a new trade |

## Run Locally

```bash
npm install
node src/index.js
```

## Run with Docker

```bash
docker build -t stock-market-api .
docker run -p 3000:3000 stock-market-api
```

## Authentication

Register and login to receive a JWT token. Add the token to protected requests:

```
Authorization: Bearer <your_token>
```
