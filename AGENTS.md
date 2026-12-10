# AGENTS.md

React 19 + Vite app that shows the profile and recent media of an Instagram account. You paste a token; the app asks [instagram-api-nodejs](https://github.com/pcmnac/instagram-api-nodejs) for the data. Details in [README.md](./README.md).

## Layout

- `src/service/api.js` the only place that talks to the API; `src/service/time.js` relative dates.
- `src/components/` `home`, `input-bar`, `profile`, `media`, `media-item`; `src/App.jsx`, `src/main.jsx`.
- Tests live next to the code (`*.test.jsx`) and in `src/test/`; HTTP is mocked.
- `.env.example` documents `VITE_API_URL`; `dist/` is build output (git-ignored).
- `.github/workflows/` CI (`ci.yml`) and CodeQL (`codeql.yml`); `.github/dependabot.yml`.
- `docs/adr/` decision records.

## Commands

- `npm ci` install.
- `npm run check` lint, format check, tests and build; this is what CI runs. Run it before every PR.
- `npm run lint`, `npm run format` (writes), `npm test`, `npm run build`, `npm run preview`.
- `npm start` Vite dev server on port 5173; stop it yourself when done.

## Conventions

- Every dependency is an exact version (no `^`, `~`, `*`). `.npmrc` has `save-exact`, `ignore-scripts=true`, `engine-strict`, `audit-level=high`, `min-release-age=3`.
- npm is the package manager (`packageManager` pins it).
- The token is typed in the page, kept in memory and sent only in the `Authorization: Bearer` header.
- Only `VITE_*` variables reach the bundle, so they are public.
- GitHub Actions are pinned by full commit SHA with a `# vX.Y.Z` comment.
- Dependabot PRs use the `⬆️` commit prefix.

## Do not

- Do not loosen pins, add `^`/`~`, or switch to pnpm or yarn.
- Do not enable dependency lifecycle scripts.
- Do not put secrets or tokens in `VITE_*` variables, the code or `.env*` files in git.
- Do not move the token into a URL or persist it.
- Do not call the real Instagram API from tests.
- Do not add deploy jobs or secrets to CI.
