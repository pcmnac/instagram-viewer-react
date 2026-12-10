# 0001. Replace Create React App with Vite and React 19

- Status: Accepted
- Date: 2026-12-09

## Context

The 2021 app was built with Create React App, node-sass, axios and moment. That toolchain is unmaintained, and the Instagram API it depended on (Basic Display) was shut down by Meta in December 2024 (see instagram-api-nodejs).

## Decision

Move to Vite and React 19 with hooks, Sass (`sass`), and Vitest with Testing Library. `src/service/api.js` uses `fetch` and is the only place that talks to the API; `src/service/time.js` uses `Intl.RelativeTimeFormat`. `axios`, `moment`, `node-sass` and `web-vitals` were dropped. Markup became accessible and is linted with `eslint-plugin-jsx-a11y`.

## Consequences

- Build output is `dist/`, and the dev server is `npm start` (Vite, port 5173).
- The app was not run against the real service during the migration; tests use mocked HTTP.
- Only Business and Creator accounts can be shown, through the backend's Instagram Login API.
