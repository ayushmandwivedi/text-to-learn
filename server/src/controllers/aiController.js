const aiService = require("../services/aiService");
const { asyncHandler } = require("../utils/asyncHandler");
const { HttpError } = require("../utils/HttpError");

exports.generateCourse = asyncHandler(async (req, res) => {
  const topic = typeof req.body.topic === "string" ? req.body.topic.trim() : "";
  if (!topic) {
    throw new HttpError(400, "Topic is required");
  }
  if (topic.length > 300) {
    throw new HttpError(400, "Topic must be 300 characters or fewer");
  }
  const course = await aiService.generateCourse(topic);
  res.status(200).json({ data: course });
});

exports.generateLesson = asyncHandler(async (req, res) => {
  const { course, module, lesson } = req.body;
  if (!course || !module || !lesson) {
    throw new HttpError(400, "Course, module, and lesson titles are required");
  }
  const lessonOutput = await aiService.generateLesson(course, module, lesson);
  res.status(200).json({ data: lessonOutput });
});
