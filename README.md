# Text to Learn

Text to Learn is a full-stack AI-powered course generator that turns a free-form learning topic into a structured, multi-module course.

## Vision

Users provide a topic such as "Intro to React Hooks" or "Basics of Copyright Law". The application generates:

- A course title and description
- 3-6 modules with 3-5 lessons each
- Lesson objectives and structured lesson content
- Readings, code examples, videos, and multiple-choice quizzes
- Saved courses associated with authenticated users
- Hinglish narration and downloadable PDF lessons

## Product Flow

1. A user enters a topic on the home page.
2. The backend generates a course outline.
3. Each lesson is generated as structured JSON content.
4. The lesson page renders text, code, videos, and quizzes.
5. The user can save the course, listen to a Hinglish explanation, or download the lesson as PDF.

## Planned User Routes

- `/` - Course listing, creation prompt, and saved courses
- `/login` - Auth0 login entry
- `/signup` - Auth0 signup entry
- `/course/:id` - Course overview and module navigation
- `/courses/:courseId/module/:moduleIndex/lesson/:lessonIndex` - Lesson viewer

## Architecture

```text
project-root/
├── client/   # React + Vite frontend
└── server/   # Node.js + Express backend
```

## Technology Stack

- Frontend: React, Vite, React Router, Tailwind CSS or Chakra UI
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: Auth0
- AI: Gemini or OpenAI-compatible text generation
- Video: YouTube Data API v3
- Export: html2canvas and jsPDF

## API Design

- `POST /api/generate-course`
- `POST /api/generate-lesson`
- `GET /api/youtube?query=...`
- `POST /api/save-course`
- `GET /api/user-courses`
- `POST /api/tts` for Hinglish audio

## Development Roadmap

1. Project conception and prototype
2. Backend setup
3. Frontend setup
4. Auth0 authentication
5. MongoDB schemas
6. Structured lesson rendering
7. React Router and application layout
8. AI course and lesson generation
9. YouTube video integration
10. Hinglish explanation and TTS
11. PDF export
12. Render and Vercel deployment
13. Showcase and documentation

## Milestone 2 - Backend

See [docs/milestone-2.md](docs/milestone-2.md) for the backend milestone details.

The Express backend is located in `server/`. Start it locally with:

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

The API health check is available at `GET /api/health`.

## Milestone 3 - Frontend

See [docs/milestone-3.md](docs/milestone-3.md) for the frontend setup details.

## Milestone 4 - Authentication

See [docs/milestone-4.md](docs/milestone-4.md) for the Auth0 integration details.

## Milestone 5 - Database Schema

See [docs/milestone-5.md](docs/milestone-5.md) for course, module, and lesson relationships.

## Milestone 6 - Lesson Rendering

See [docs/milestone-6.md](docs/milestone-6.md) for structured lesson block components.

## Milestone 7 - Routing and Layout

See [docs/milestone-7.md](docs/milestone-7.md) for route and loading behavior.

## Milestone 8 - AI Generation

See [docs/milestone-8.md](docs/milestone-8.md) for prompt design and generation APIs.

## Milestone 9 - YouTube Integration

See [docs/milestone-9.md](docs/milestone-9.md) for video search and embedding.

## Milestone 10 - Hinglish Audio

See [docs/milestone-10.md](docs/milestone-10.md) for translation and text-to-speech.

## Milestone 11 - PDF Export

See [docs/milestone-11.md](docs/milestone-11.md) for lesson PDF download.

## Milestone 12 - Deployment

See [docs/milestone-12.md](docs/milestone-12.md) for Render, Vercel, and CI/CD setup.

## Milestone 13 - Showcase

See [docs/milestone-13.md](docs/milestone-13.md) for documentation, demo, and resume integration.

## Architecture

```text
React/Vite client
  -> React Router + Auth0
  -> Express REST API
  -> Mongoose/MongoDB
  -> Gemini, YouTube, and TTS integrations
```

## Local Setup

### Backend

```bash
cd server
npm install
cp .env.example .env
npm test
npm run dev
```

### Frontend

```bash
cd client
npm install
cp .env.example .env
npm run dev
npm run build
```

Set real Auth0, MongoDB, Gemini, and YouTube values before enabling external integrations.

## Milestone 1 Status

The first milestone establishes the concept, user journey, feature scope, routes, core components, and technical architecture. See [docs/milestone-1.md](docs/milestone-1.md) for the complete planning baseline.
