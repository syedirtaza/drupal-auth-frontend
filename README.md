# Frontend Auth App

Vite + TypeScript frontend using Lit web components. It talks to the Drupal backend through JSON APIs and stores the returned JWT bearer session in local storage.

## Architecture

The frontend is a multi-page Vite app. Each page mounts one Lit web component, and all backend calls go through one API service.

Tracked source layout:

```text
frontend/
	package.json
	package-lock.json
	vite.config.ts
	tsconfig.json
	.env.example
	index.html
	register.html
	login.html
	forgot-password.html
	reset-password.html
	dashboard.html
	src/
		index.ts
		services/
			api.ts
		components/
			shared-styles.ts
			register.ts
			login.ts
			forgot-password.ts
			reset-password.ts
			dashboard.ts
```

Generated or local-only files ignored by Git:

```text
frontend/node_modules/
frontend/dist/
frontend/.env
frontend/.env.local
```

### Frontend Responsibilities

| Layer | Files | Responsibility |
| --- | --- | --- |
| API client | `src/services/api.ts` | Centralizes `fetch`, JSON parsing, API errors, JWT storage, and bearer headers. |
| Shared styling | `src/components/shared-styles.ts` | Provides the layout, form, panel, and message styles reused by all auth screens. |
| Registration | `src/components/register.ts` | Calls `/api/auth/register`, saves the returned JWT session, and redirects to the dashboard. |
| Login | `src/components/login.ts` | Calls `/api/auth/login`, saves the returned JWT session, and redirects to the dashboard. |
| Forgot password | `src/components/forgot-password.ts` | Calls `/api/auth/forgot-password` and displays the generic reset response. |
| Reset password | `src/components/reset-password.ts` | Reads `uid` and `token` from the URL and calls `/api/auth/reset-password`. |
| Dashboard | `src/components/dashboard.ts` | Calls `/api/user/me` with the stored bearer token and renders the welcome state. |

### Browser Flow

```text
register.html or login.html
	-> Drupal auth API returns JWT
	-> src/services/api.ts saves session in localStorage
	-> dashboard.html loads
	-> /api/user/me is called with Authorization: Bearer <token>
	-> dashboard renders the current Drupal user
```

## Install and Run

```powershell
Set-Location C:\xampp\htdocs\drupal\frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open `http://127.0.0.1:5173/login.html`.

## Configure API Base URL

Create `.env` from `.env.example` if your Drupal web root differs:

```powershell
Copy-Item .env.example .env
```

```env
VITE_API_BASE_URL=http://127.0.0.1:8088
```

Restart `npm run dev` after changing `.env`.

## Swagger

Swagger is served by the Drupal backend, not the frontend. With the local backend running, open:

```text
http://127.0.0.1:8088/api/docs
```

The raw OpenAPI contract is available at:

```text
http://127.0.0.1:8088/api/docs/openapi.yml
```

## Pages and Components

| Page | Web component | Purpose |
| --- | --- | --- |
| `register.html` | `<auth-register>` | Register and start a JWT session. |
| `login.html` | `<auth-login>` | Login and start a JWT session. |
| `forgot-password.html` | `<auth-forgot-password>` | Request a password reset email. |
| `reset-password.html` | `<auth-reset-password>` | Submit reset token and new password. |
| `dashboard.html` | `<auth-dashboard>` | Protected welcome dashboard using `/api/user/me`. |

## Build

```powershell
npm run build
```

The production output is written to `dist/`.