process.env.NODE_ENV = "test";

const test = require("node:test");
const assert = require("node:assert/strict");

const app = require("../src/app");
const Course = require("../src/models/Course");
const Module = require("../src/models/Module");
const Lesson = require("../src/models/Lesson");
const aiService = require("../src/services/aiService");

async function request(path, options = {}) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const address = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${address.port}${path}`, options);
    return {
      status: response.status,
      body: await response.json()
    };
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve()))
    );
  }
}

test("health endpoint reports API status", async () => {
  const response = await request("/api/health");
  assert.equal(response.status, 200);
  assert.equal(response.body.status, "ok");
  assert.equal(response.body.service, "text-to-learn-api");
});

test("unknown API route returns JSON 404", async () => {
  const response = await request("/api/not-a-route");
  assert.equal(response.status, 404);
  assert.equal(response.body.error.status, 404);
});

test("course schema requires title and creator", async () => {
  const course = new Course({ description: "Test" });
  const error = await course.validate().catch((validationError) => validationError);
  assert.equal(error.errors.title.kind, "required");
  assert.equal(error.errors.creator.kind, "required");
});

test("module schema requires title and course", async () => {
  const module = new Module({});
  const error = await module.validate().catch((validationError) => validationError);
  assert.equal(error.errors.title.kind, "required");
  assert.equal(error.errors.course.kind, "required");
});

test("lesson schema supports structured content and defaults enrichment off", async () => {
  const lesson = new Lesson({
    title: "What is AI?",
    content: [{ type: "heading", text: "Introduction" }]
  });
  await lesson.validate();
  assert.equal(lesson.isEnriched, false);
  assert.equal(lesson.content[0].type, "heading");
});

test("course prompt requires a topic and strict JSON output", () => {
  const prompt = aiService.generateCoursePrompt("React Hooks");
  assert.match(prompt, /React Hooks/);
  assert.match(prompt, /raw JSON only/);
  assert.match(prompt, /3 to 6 modules/);
});

test("course validator accepts 3 modules with 3 to 5 lessons", () => {
  const course = aiService.generateCourse;
  assert.equal(typeof course, "function");
  aiService.validateCourseOutline({
    title: "Test",
    modules: [
      { title: "A", lessons: [{ title: "A1" }, { title: "A2" }, { title: "A3" }] },
      { title: "B", lessons: [{ title: "B1" }, { title: "B2" }, { title: "B3" }] },
      { title: "C", lessons: [{ title: "C1" }, { title: "C2" }, { title: "C3" }] }
    ]
  });
});

test("youtube endpoint requires a search query", async () => {
  const response = await request("/api/youtube");
  assert.equal(response.status, 400);
  assert.equal(response.body.error.status, 400);
});

test("youtube endpoint reports missing API key clearly", async () => {
  delete process.env.YOUTUBE_API_KEY;
  const response = await request("/api/youtube?query=react%20hooks");
  assert.equal(response.status, 503);
  assert.match(response.body.error.message, /YOUTUBE_API_KEY/);
});

test("tts endpoint requires lesson text", async () => {
  const response = await request("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({})
  });
  assert.equal(response.status, 400);
  assert.match(response.body.error.message, /text is required/);
});
