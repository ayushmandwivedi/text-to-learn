function generateCoursePrompt(topic) {
  return [
    "Generate a complete online course outline.",
    "Return raw JSON only. Do not wrap it in Markdown.",
    "Create a title, description, tags, and 3 to 6 modules.",
    "Each module must contain 3 to 5 lesson title strings.",
    "Progress from foundational concepts to advanced concepts.",
    'Use this exact JSON shape: {"title":string,"description":string,"tags":[string],"modules":[{"title":string,"lessons":[{"title":string}]}]}',
    `Topic: ${topic}`
  ].join("\n");
}

function generateLessonPrompt(course, module, lesson) {
  return [
    "Generate one detailed lesson.",
    "Return raw JSON only. Do not wrap it in Markdown.",
    "Include objectives and structured content blocks.",
    "Use heading, paragraph, code, video, and mcq block types.",
    "Include code only when relevant.",
    "The video block must use a search query and must not use a direct URL.",
    "Add 4 to 5 MCQs at the end, each with an explanation.",
    'Use this exact JSON shape: {"title":string,"objectives":[string],"content":[{"type":"heading","text":string},{"type":"paragraph","text":string},{"type":"code","language":string,"text":string},{"type":"video","query":string},{"type":"mcq","question":string,"options":[string],"answer":number,"explanation":string}]}',
    `Course: ${course}`,
    `Module: ${module}`,
    `Lesson: ${lesson}`
  ].join("\n");
}

function parseJsonResponse(text) {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/, "")
    .trim();
  return JSON.parse(cleaned);
}

function validateCourseOutline(course) {
  if (!course || typeof course.title !== "string") {
    throw new Error("AI course output is missing a title");
  }
  if (!Array.isArray(course.modules) || course.modules.length < 3 || course.modules.length > 6) {
    throw new Error("AI course output must contain 3 to 6 modules");
  }
  for (const module of course.modules) {
    if (!module.title || !Array.isArray(module.lessons) || module.lessons.length < 3 || module.lessons.length > 5) {
      throw new Error("AI course output must contain 3 to 5 lessons per module");
    }
  }
}

function validateLesson(lesson) {
  if (!lesson || typeof lesson.title !== "string") {
    throw new Error("AI lesson output is missing a title");
  }
  if (!Array.isArray(lesson.objectives) || !lesson.objectives.length) {
    throw new Error("AI lesson output is missing objectives");
  }
  if (!Array.isArray(lesson.content) || !lesson.content.length) {
    throw new Error("AI lesson output is missing content");
  }
  const mcqs = lesson.content.filter((block) => block.type === "mcq");
  if (mcqs.length < 4 || mcqs.length > 5) {
    throw new Error("AI lesson output must contain 4 to 5 MCQs");
  }
  for (const mcq of mcqs) {
    if (
      !mcq.question ||
      !Array.isArray(mcq.options) ||
      mcq.options.length < 2 ||
      typeof mcq.answer !== "number" ||
      !mcq.explanation
    ) {
      throw new Error("AI lesson output contains an invalid MCQ");
    }
  }
}

async function callGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json"
        },
        contents: [{ role: "user", parts: [{ text: prompt }] }]
      })
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API returned ${response.status}`);
  }
  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
}

function fallbackCourse(topic) {
  const title = topic.trim();
  return {
    title,
    description: `A structured introduction to ${title}.`,
    tags: [title],
    modules: [
      {
        title: "Foundations",
        lessons: [
          { title: `Introduction to ${title}` },
          { title: "Core concepts" },
          { title: "Key terminology" }
        ]
      },
      {
        title: "Practical Basics",
        lessons: [
          { title: "A first worked example" },
          { title: "Common patterns" },
          { title: "Practice exercises" }
        ]
      },
      {
        title: "Advanced Application",
        lessons: [
          { title: "Real-world application" },
          { title: "Common mistakes" },
          { title: "Next steps" }
        ]
      }
    ]
  };
}

async function generateCourse(topic) {
  const aiText = await callGemini(generateCoursePrompt(topic));
  if (!aiText) {
    return { ...fallbackCourse(topic), _generation: { mode: "template" } };
  }
  const course = parseJsonResponse(aiText);
  validateCourseOutline(course);
  return { ...course, _generation: { mode: "gemini" } };
}

async function generateLesson(course, module, lesson) {
  const aiText = await callGemini(generateLessonPrompt(course, module, lesson));
  if (!aiText) {
    return {
      title: lesson,
      objectives: [
        `Understand the key ideas in ${lesson}`,
        "Recognize practical applications",
        "Identify common misconceptions"
      ],
      content: [
        { type: "heading", text: lesson },
        { type: "paragraph", text: `This lesson introduces ${lesson} in the context of ${course}.` },
        { type: "video", query: `${lesson} ${course} tutorial` },
        {
          type: "mcq",
          question: `What is the main goal of learning ${lesson}?`,
          options: ["Memorizing unrelated facts", "Understanding the concept and application", "Skipping practice", "Avoiding examples"],
          answer: 1,
          explanation: "The lesson aims to build understanding and practical application."
        },
        {
          type: "mcq",
          question: "What should you do after reading a lesson?",
          options: ["Ignore the examples", "Practice the concepts", "Stop learning", "Delete the notes"],
          answer: 1,
          explanation: "Practice helps reinforce understanding."
        },
        {
          type: "mcq",
          question: "Which approach improves learning?",
          options: ["Passive repetition only", "Active use and review", "Skipping objectives", "Avoiding quizzes"],
          answer: 1,
          explanation: "Active use and review strengthen retention."
        },
        {
          type: "mcq",
          question: "Why are objectives useful?",
          options: ["They replace the lesson", "They describe what learners should achieve", "They remove all detail", "They prevent practice"],
          answer: 1,
          explanation: "Objectives clarify the intended learning outcomes."
        }
      ],
      _generation: { mode: "template" }
    };
  }
  const lessonOutput = parseJsonResponse(aiText);
  validateLesson(lessonOutput);
  return { ...lessonOutput, _generation: { mode: "gemini" } };
}

module.exports = {
  generateCoursePrompt,
  generateLessonPrompt,
  parseJsonResponse,
  validateCourseOutline,
  validateLesson,
  generateCourse,
  generateLesson
};
