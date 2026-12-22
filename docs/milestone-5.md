# Milestone 5 - Database Schema Design

## Goal

Implement the MongoDB relationships for courses, modules, and lessons using Mongoose with validation and cascade-safe deletion behavior.

## Relationships

```text
Course
  -> modules[]
Module
  -> course
  -> lessons[]
Lesson
  -> module
```

## Implemented

- Course title, description, creator, tags, and module references
- Module title, description, course reference, order, and lesson references
- Lesson title, objectives, rich content blocks, enrichment flag, and module reference
- Course population with nested modules and lessons
- Module population with lessons
- Automatic course/module reference updates during creation
- Cascade deletion for courses and modules
- Reference cleanup for lesson deletion
- Module CRUD API routes
- Complete lesson CRUD API routes
- Schema validation tests

## Module Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/modules/course/:courseId` | List course modules |
| POST | `/api/modules` | Create a module |
| GET | `/api/modules/:id` | Retrieve a module |
| PATCH | `/api/modules/:id` | Update a module |
| DELETE | `/api/modules/:id` | Delete a module and its lessons |

## Acceptance Criteria

- [x] Course stores creator and module references
- [x] Module belongs to a course
- [x] Module stores ordered lesson references
- [x] Lesson belongs to a module
- [x] Rich lesson content uses mixed structured blocks
- [x] Required fields are validated
- [x] Hierarchy CRUD routes exist
- [x] Course and module deletion removes dependent data
- [x] Schema behavior has focused tests

## Next Milestone

Milestone 6 will implement modular React block components for structured lesson content.
