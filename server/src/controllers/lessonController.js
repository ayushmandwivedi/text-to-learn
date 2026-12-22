const Lesson = require("../models/Lesson");
const { asyncHandler } = require("../utils/asyncHandler");
const { HttpError } = require("../utils/HttpError");

exports.getLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) {
    throw new HttpError(404, "Lesson not found");
  }
  res.status(200).json({ data: lesson });
});

exports.createLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.create(req.body);
  res.status(201).json({ data: lesson });
});

exports.updateLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!lesson) {
    throw new HttpError(404, "Lesson not found");
  }
  res.status(200).json({ data: lesson });
});
