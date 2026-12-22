# Milestone 7 - React Router and Sidebar Layout

## Goal

Establish route-based navigation with a persistent sidebar/topbar layout and reliable loading and error behavior.

## Implemented

- React Router route structure for home, course, lesson, auth, and 404 views
- Persistent `AppLayout` with `<Outlet />`
- Lazy-loaded route components
- Route-level loading fallback
- Application error boundary
- Sidebar navigation
- Topbar authentication actions
- Friendly API and validation error components
- Existing loading state for generation feedback
- Responsive navigation layout

## Route Map

| Route | Purpose |
| --- | --- |
| `/` | Home and prompt |
| `/course/:id` | Course overview |
| `/courses/:courseId/module/:moduleIndex/lesson/:lessonIndex` | Lesson viewer |
| `/login` | Auth0 login redirect |
| `/signup` | Auth0 signup redirect |
| `*` | Not found |

## Acceptance Criteria

- [x] Nested routes render through `Outlet`
- [x] Sidebar and topbar persist across application routes
- [x] Route pages load lazily
- [x] Loading fallback renders during route loading
- [x] Route and rendering failures have a recovery UI
- [x] API/generation errors use an accessible message
- [x] Unknown routes render a 404 page

## Next Milestone

Milestone 8 will implement strict AI course outline and lesson JSON generation.
