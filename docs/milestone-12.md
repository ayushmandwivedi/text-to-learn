# Milestone 12 - Hosting and Deployment

## Goal

Prepare the backend and frontend for Render and Vercel deployment with automated GitHub Actions validation.

## Backend on Render

Use `render.yaml` or manually configure:

- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Health check: `/api/health`

Required environment variables:

```text
PORT
MONGO_URI
AUTH0_ISSUER
AUTH0_AUDIENCE
GEMINI_API_KEY
YOUTUBE_API_KEY
CLIENT_ORIGIN
```

## Frontend on Vercel

Use the `client` directory as the project root and configure:

```text
VITE_AUTH0_DOMAIN
VITE_AUTH0_CLIENT_ID
VITE_AUTH0_AUDIENCE
VITE_API_URL
VITE_YOUTUBE_API_KEY
```

`client/vercel.json` provides SPA route rewrites.

## CI/CD

- Backend workflow installs dependencies and runs tests
- Frontend workflow installs dependencies and creates a production build
- Both workflows run on pushes and pull requests to `main`
- Render and Vercel can deploy automatically after successful repository pushes

## Acceptance Criteria

- [x] Render infrastructure configuration exists
- [x] Backend environment variables are documented
- [x] Vercel SPA configuration exists
- [x] Frontend environment variables are documented
- [x] Backend GitHub Actions workflow exists
- [x] Frontend GitHub Actions workflow exists
- [x] Deployment health check is configured

## Next Milestone

Milestone 13 will finalize showcase and documentation assets.
