const Lesson = require("../models/Lesson");
const Module = require("../models/Module");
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
  if (req.body.module) {
    const module = await Module.findById(req.body.module);
    if (!module) {
      throw new HttpError(404, "Module not found");
    }
  }
  const lesson = await Lesson.create(req.body);
  if (lesson.module) {
    await Module.updateOne(
      { _id: lesson.module },
      { $addToSet: { lessons: lesson._id } }
    );
  }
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

exports.deleteLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) {
    throw new HttpError(404, "Lesson not found");
  }
  if (lesson.module) {
    await Module.updateOne(
      { _id: lesson.module },
      { $pull: { lessons: lesson._id } }
    );
  }
  await lesson.deleteOne();
  res.status(204).send();
});
