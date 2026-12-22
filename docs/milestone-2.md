# Milestone 2 - Backend Setup

## Goal

Establish a modular Node.js and Express backend for course generation, course management, authentication integration, and MongoDB persistence.

## Structure

```text
server/
├── server.js
├── src/
│   ├── app.js
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
└── test/
```

## Implemented

- Express application entry point
- MongoDB connection configuration
- Environment variable template
- CORS, Helmet security headers, and JSON request parsing
- Central 404 and error handling middleware
- Modular health, course, and lesson routes
- Course and lesson controllers
- Course, Module, and Lesson Mongoose schemas
- ObjectId route validation
- Async controller error forwarding
- API service placeholders for later AI integration
- Node test coverage for health and 404 behavior

## API Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | API health check |
| GET | `/api/courses` | List courses |
| POST | `/api/courses` | Create a course |
| GET | `/api/courses/:id` | Retrieve a populated course |
| PATCH | `/api/courses/:id` | Update a course |
| DELETE | `/api/courses/:id` | Delete a course |
| POST | `/api/lessons` | Create a lesson |
| GET | `/api/lessons/:id` | Retrieve a lesson |
| PATCH | `/api/lessons/:id` | Update a lesson |

## Environment

Copy `server/.env.example` to `server/.env` and provide a MongoDB URI before starting the server.

## Acceptance Criteria

- [x] Express entry point starts the application
- [x] MongoDB connection is isolated in configuration
- [x] Backend follows modular folder responsibilities
- [x] Course and lesson CRUD routes are defined
- [x] Mongoose models cover the course hierarchy
- [x] Central JSON error handling exists
- [x] Unknown routes return a JSON 404
- [x] Health endpoint is testable
- [x] Environment variables are documented

## Next Milestone

Milestone 3 will configure the React and Vite frontend, routing, application layout, and reusable UI foundation.
