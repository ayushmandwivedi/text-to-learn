# Milestone 1 - Project Conception and Prototype Thinking

## Goal

Build a full-stack, AI-powered web application that lets users submit a learning topic and receive a complete, structured course.

## User Problem

Students and self-learners often need to search across many sources to create an organized learning path. They also need content that is accessible, concise, and usable offline.

## User-Centered Solutions

- Generate a complete course immediately from one topic prompt
- Organize learning into modules and progressive lessons
- Present lesson objectives and structured study material
- Include code, videos, readings, and quizzes
- Provide Hinglish explanations for accessibility
- Save courses to revisit later
- Export individual lessons as PDFs for offline learning

## Core Features

| Feature | Scope |
| --- | --- |
| Prompt to course | Accept a free-form topic and generate a title, description, tags, modules, and lesson titles |
| Rich lessons | Render headings, paragraphs, code, video search queries, and MCQs |
| PDF lesson download | Export formatted lesson content for offline use |
| Hinglish explanations | Translate English lesson text into contextual Hinglish and provide TTS audio |
| Secure login | Authenticate users through Auth0 |
| Persistent courses | Save and retrieve courses by Auth0 user identity |
| Responsive UI | Use a navigable, polished, mobile-friendly layout |

## Target Course Structure

Each generated course contains:

- 3-6 modules
- 3-5 lessons per module
- A clear title and description
- Tags for categorization
- Lesson objectives
- Structured content blocks
- Suggested readings or external resources
- 4-5 MCQs at the end of enriched lessons

## Primary User Flow

```text
Home
  -> Enter a topic
  -> Generate course
  -> Review course overview
  -> Open a lesson
  -> Read / interact / watch / listen
  -> Save course or download PDF
```

## Application Routes

| Route | Purpose |
| --- | --- |
| `/` | Application shell, course listing, and course creation |
| `/login` | Auth0 login flow |
| `/signup` | Auth0 signup flow |
| `/course/:id` | Course overview |
| `/courses/:courseId/module/:moduleIndex/lesson/:lessonIndex` | Specific lesson viewer |

## Required UI Components

- `PromptForm` - Captures topic input and generation state
- `SidebarNavigation` - Provides primary navigation
- `LessonRenderer` - Renders structured lesson blocks
- `HeadingBlock` - Heading content
- `ParagraphBlock` - Paragraph content
- `CodeBlock` - Syntax-formatted code
- `VideoBlock` - YouTube search and embed experience
- `MCQBlock` - Interactive multiple-choice question
- `DownloadButton` / `LessonPDFExporter` - PDF export
- `LoadingSpinner` - Generation and API loading feedback
- `ErrorMessage` - Friendly API and validation errors

## Lesson Content Contract

Lesson content is modeled as an array of typed blocks:

```json
[
  { "type": "heading", "text": "Introduction" },
  { "type": "paragraph", "text": "Lesson text" },
  { "type": "code", "language": "python", "text": "print('Hello')" },
  { "type": "video", "query": "Introduction tutorial" },
  {
    "type": "mcq",
    "question": "What is the key concept?",
    "options": ["Option A", "Option B", "Option C"],
    "answer": 1,
    "explanation": "Option B is correct because..."
  }
]
```

## Data Model

- `Course`: title, description, creator, modules, tags
- `Module`: title, parent course, lessons
- `Lesson`: title, objectives, structured content, enrichment flag, parent module

## AI Behavior Requirements

- Generate a logical progression from foundational to advanced topics
- Return course outlines as raw JSON
- Return lesson content as raw JSON without Markdown wrappers
- Include 4-5 quiz questions with an explanation for the correct answer
- Use a video search query instead of a direct video URL
- Include code only where relevant

## Milestone Acceptance Criteria

- [x] Core problem and intended user are documented
- [x] Feature scope is approved
- [x] Primary user journey is defined
- [x] Application routes are defined
- [x] Reusable UI components are identified
- [x] Course/module/lesson hierarchy is established
- [x] Lesson JSON contract is specified
- [x] AI generation behavior is specified
- [x] Repository and development structure are initialized

## Next Milestone

Milestone 2 will implement the Node.js and Express backend structure, route modules, controllers, middleware, configuration, models, and service boundaries.
