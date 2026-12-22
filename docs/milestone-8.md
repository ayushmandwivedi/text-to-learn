# Milestone 8 - AI Prompt Design

## Goal

Generate structured course outlines and detailed lesson JSON from tightly designed prompts.

## Implemented

- `generateCoursePrompt(topic)` prompt builder
- `generateLessonPrompt(course, module, lesson)` prompt builder
- Gemini REST integration with configurable model
- Raw JSON response parsing with Markdown fence cleanup
- Course and lesson structure validation
- 3-6 module and 3-5 lesson constraint checks
- 4-5 MCQ lesson validation
- Explicit template fallback with generation mode metadata
- `POST /api/generate-course`
- `POST /api/generate-lesson`
- Frontend topic submission and generated-course preview
- Loading and error states for generation

## API Examples

```http
POST /api/generate-course
Content-Type: application/json

{"topic":"Introduction to React Hooks"}
```

```http
POST /api/generate-lesson
Content-Type: application/json

{
  "course":"Introduction to React Hooks",
  "module":"Foundations",
  "lesson":"What are Hooks?"
}
```

## Acceptance Criteria

- [x] Course prompts specify title, description, tags, and modules
- [x] Lesson prompts specify objectives and typed content
- [x] AI must return raw JSON
- [x] Video blocks use search queries
- [x] Code blocks are conditional
- [x] Lessons require 4-5 MCQs
- [x] Parsed output is validated
- [x] Missing Gemini configuration uses a clearly identified template
- [x] Generation API routes exist
- [x] Frontend displays generated course outlines

## Next Milestone

Milestone 9 will resolve video search queries through the YouTube Data API.
