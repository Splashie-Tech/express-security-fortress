# Express Security Fortress

A minimal Express.js API scaffold built for security-first authentication flows.

## What it is

This project demonstrates secure middleware and protected authentication routing using:

- Express 5
- Helmet for HTTP hardening
- CORS validation based on a strict origin whitelist
- Rate limiting for global API and auth-specific routes
- Zod schema validation for request bodies
- Structured HTTP error responses
- Jest + Supertest integration tests for validation, auth, and rate limiting

## Key features

- `helmet` with CSP, HSTS, `X-Frame-Options`, and `hidePoweredBy`
- Custom CORS middleware requiring a validated `CORS_ORIGIN`
- Global rate limiting plus a stricter auth limiter on `/api/auth/login`
- Zod-based login payload validation
- Mocked auth behavior with specific responses for invalid credentials, locked accounts, and successful authentication

## Requirements

- Node.js 20+ or compatible runtime
- npm

## Install

```bash
npm install
```

> Note: the `start` script uses `tsx src/server.ts`. If `npm start` fails because `tsx` is missing, install it globally or add it to dependencies.

## Environment

Create a `.env` file at the project root with:

```env
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:3000
```

## Scripts

- `npm run build` — compile TypeScript sources
- `npm start` — launch the API server
- `npm test` — run Jest tests in `test` mode

## API

### POST `/api/auth/login`

Request body:

```json
{
  "email": "user@example.com",
  "password": "CorrectPassword123!"
}
```

Responses:

- `200` — authenticated successfully
- `400` — request validation failed
- `401` — invalid credentials
- `403` — locked account (`honeypot@threat.com`)
- `429` — too many auth attempts

## Project structure

- `src/app.ts` — Express app setup and middleware registration
- `src/server.ts` — server bootstrap
- `src/routes/auth.ts` — auth route and login logic
- `src/middleware/security.ts` — Helmet and CORS settings
- `src/middleware/rateLimiter.ts` — global and auth-specific rate limiting
- `src/config/env.ts` — environment validation with Zod
- `tests/security.test.ts` — integration tests

## Testing

Run:

```bash
npm test
```

The test suite covers validation failures, unauthorized access, forbidden locked accounts, and rate limiting.

## Security considerations

- All authentication traffic is protected by a strict per-route rate limiter.
- CORS is explicitly restricted to a single origin from environment configuration.
- Request payloads are validated with a schema before route logic executes.
- Helmet is configured to reduce attack surface via secure headers.

## License

ISC
