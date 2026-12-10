# instagram-viewer-react

A small React app that shows the profile and the recent media of an Instagram account. You paste an access token, the app asks
[instagram-api-nodejs](https://github.com/pcmnac/instagram-api-nodejs) for the data and renders a grid of the posts (with the
caption on hover or focus, a video/carousel marker and a link to each post on Instagram).

> **Upstream status (checked December 2026).** The original version relied on the Instagram _Basic Display API_ (personal
> accounts), which Meta shut down on December 4, 2024. The backend now uses the
> [Instagram API with Instagram Login](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login),
> which only serves **Business and Creator** accounts. This app was not run against the real service during the 2026
> modernization; its tests use mocked HTTP.

## Requirements

- Node.js >= 22 and npm
- A running [instagram-api-nodejs](https://github.com/pcmnac/instagram-api-nodejs) and an Instagram user access token of a
  Business or Creator account

## Run

```sh
npm ci
cp .env.example .env.local   # optional: VITE_API_URL, default http://localhost:5000
npm start                    # Vite dev server on http://localhost:5173
```

The API only answers browsers from the origins in its `CORS_ORIGINS` (its default is `http://localhost:5173`, this app's dev
port). Paste the token in the field and press **Fetch**. The token is only kept in memory and is sent to the API in an
`Authorization: Bearer` header, never in the URL. Nothing secret is part of the bundle: only `VITE_*` variables, which are public.

## Scripts

| Script                                    | What                                          |
| ----------------------------------------- | --------------------------------------------- |
| `npm start`                               | Vite dev server                               |
| `npm run build` / `npm run preview`       | production build to `dist/` / serve it        |
| `npm run lint`                            | ESLint 9 (flat config, react-hooks, jsx-a11y) |
| `npm run format` / `npm run format:check` | Prettier                                      |
| `npm test`                                | Vitest + Testing Library                      |
| `npm run check`                           | lint + format check + tests + build (CI)      |

## Layout

- `src/service/api.js`: the only place that talks to the API (fetch, Authorization header, readable errors).
- `src/service/time.js`: "3 days ago" with `Intl.RelativeTimeFormat` (replaces moment).
- `src/components/`: `home` (state and loading/error), `input-bar` (labelled form), `profile`, `media` (a list) and `media-item`.
- Migrated from Create React App to Vite and React 19; class-free hooks; axios, moment, node-sass and web-vitals were dropped.

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; nothing here needs one.
- **Exact versions, no ranges.** `save-exact=true`; every `dependencies`/`devDependencies` entry is exact. The lockfile is committed and CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` (days) in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}`; `packageManager` pins the npm version.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`).

## Documentation

[AGENTS.md](./AGENTS.md) (guide for coding agents), [docs/adr](./docs/adr/README.md) (decision records) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
