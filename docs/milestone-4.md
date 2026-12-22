# Milestone 4 - Authentication

## Goal

Integrate Auth0 OAuth 2.0 authentication across the React frontend and Express backend.

## Frontend

- Wrap the application with `Auth0Provider`
- Enable redirect login and logout
- Access user and token state through `useAuth0`
- Cache sessions in local storage and enable refresh tokens
- Protect course and lesson routes
- Configure Auth0 domain, client ID, audience, and API URL through environment variables
- Expose an authenticated API request hook that adds a Bearer access token

## Backend

- Validate RS256 bearer access tokens
- Require `AUTH0_ISSUER` and `AUTH0_AUDIENCE`
- Attach Auth0 identity data to `req.user`
- Protect course creation, updates, and deletion
- Protect lesson creation and updates
- Provide authenticated save-course and user-course API aliases

## Authenticated Routes

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/save-course` | Save a course to the authenticated user |
| GET | `/api/user-courses` | List courses owned by the authenticated user |
| POST | `/api/courses` | Create a course |
| PATCH | `/api/courses/:id` | Update a course |
| DELETE | `/api/courses/:id` | Delete a course |
| POST | `/api/lessons` | Create a lesson |
| PATCH | `/api/lessons/:id` | Update a lesson |

## Configuration

Set the following values before using authentication:

```text
VITE_AUTH0_DOMAIN
VITE_AUTH0_CLIENT_ID
VITE_AUTH0_AUDIENCE
AUTH0_ISSUER
AUTH0_AUDIENCE
```

## Acceptance Criteria

- [x] Auth0 React SDK wraps the application
- [x] Login and logout controls use Auth0
- [x] Login and signup routes start Auth0 redirects
- [x] Course and lesson routes require authentication
- [x] API requests can include an access token
- [x] Backend validates bearer access tokens
- [x] Protected routes attach Auth0 user metadata
- [x] Environment variables are documented

## Next Milestone

Milestone 5 will complete and validate the MongoDB course/module/lesson schema relationships.
