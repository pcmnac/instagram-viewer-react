# 0002. Keep the Instagram token in memory and send it in a header

- Status: Accepted
- Date: 2026-12-09

## Context

The app needs a user access token to read an account. The backend used to accept the token as a `?token=` query parameter, which ends up in access logs.

## Decision

The user pastes the token in the page. It is kept in memory only and sent to the API in an `Authorization: Bearer` header, never in the URL. The only configuration is `VITE_API_URL` (default `http://localhost:5000`); `VITE_*` variables are public, so no secret goes there.

## Consequences

- The token is lost on reload and must be pasted again.
- This matches the backend, which no longer accepts `?token=` (instagram-api-nodejs ADR 0002).
- The backend must list this app's origin in its `CORS_ORIGINS` (its default is the Vite dev origin `http://localhost:5173`).
