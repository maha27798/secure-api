# Secure Signup/Login API

A Node.js authentication API built to practice and document common web application
security measures: input validation, password hashing, JWT-based authentication,
security headers, structured logging, and basic penetration testing.

## Features

- **Input validation** — email format validated with `validator.js`
- **Password hashing** — `bcrypt` (10 salt rounds), passwords never stored or returned in plain text
- **JWT authentication** — tokens signed with a secret stored in an environment variable (not hardcoded)
- **Protected routes** — middleware verifies the JWT before granting access
- **Security headers** — `helmet` applied globally
- **Structured logging** — `winston` logs every request and auth event to console and file

## Endpoints

| Method | Route | Description |
|--------|-------|--------------|
| POST | `/api/signup` | Register a new user (validates input, hashes password) |
| POST | `/api/login` | Authenticate and receive a JWT |
| GET | `/api/profile` | Protected route; requires a valid JWT |

## Security testing performed

| Test | Expected result | Result |
|------|------------------|--------|
| Access `/api/profile` with no token | 401 Unauthorized | ✅ Pass |
| Access `/api/profile` with a valid token | 200 OK, returns user data | ✅ Pass |
| `nmap -p 3000 -sV localhost` while server running | Port 3000 open | ✅ Pass |

Screenshots: [`screenshots/`](screenshots/)

## Installation

    git clone https://github.com/maha27798/secure-api.git
    cd secure-api
    npm install

Create a `.env` file in the project root (not committed to this repo):

    JWT_SECRET=your-own-random-secret-string

## Usage

    node app.js

Server runs on `http://localhost:3000`.

**Signup**
    POST /api/signup
    { "email": "test@example.com", "password": "yourpassword" }

**Login**
    POST /api/login
    { "email": "test@example.com", "password": "yourpassword" }
    → returns { "token": "..." }

**Protected route**
    GET /api/profile
    Header: Authorization: Bearer <token>

## What I'd add next

- Persistent storage (currently in-memory, resets on restart)
- Rate limiting on login to prevent brute-force attempts
- Refresh tokens

## Disclaimer

Built for learning and portfolio purposes. Not production-hardened.

## Author

Maha Fatima · [LinkedIn](https://www.linkedin.com/in/maha-fatima-cyberdesign/)
