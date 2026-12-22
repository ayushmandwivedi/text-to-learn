# Milestone 3 - Frontend Setup

## Goal

Configure a fast, modular React frontend using Vite and a structured folder layout that is ready for routing, authentication, state management, and lesson rendering.

## Implemented

- React application built with Vite
- React Router route structure
- Persistent application layout with sidebar and topbar
- Modular `components`, `pages`, `context`, `hooks`, and `utils` folders
- Global application context for generation and error state
- Topic prompt form
- Loading spinner and user-facing error component
- Environment variable template
- Responsive desktop and mobile styling
- API helper for the backend base URL
- Placeholder pages for course, lesson, authentication, and 404 states

## Routes

| Route | Page |
| --- | --- |
| `/` | Home and course prompt |
| `/course/:id` | Course overview |
| `/courses/:courseId/module/:moduleIndex/lesson/:lessonIndex` | Lesson viewer |
| `/login` | Authentication entry |
| `/signup` | Authentication entry |
| `*` | Not found page |

## Structure

```text
client/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── vite.config.js
└── package.json
```

## Local Development

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Create a production bundle with `npm run build`.

## Acceptance Criteria

- [x] Vite React project is configured
- [x] React Router DOM manages page navigation
- [x] Main layout uses an outlet for nested views
- [x] Sidebar and topbar remain consistent
- [x] Prompt form exists on the home page
- [x] Loading and error components exist
- [x] API base URL is configurable
- [x] Frontend has a responsive layout
- [x] Production build succeeds

## Next Milestone

Milestone 4 will integrate Auth0 login, protected routes, access tokens, and backend JWT validation.
