const Course = require("../models/Course");
const Module = require("../models/Module");
const Lesson = require("../models/Lesson");
const { asyncHandler } = require("../utils/asyncHandler");
const { HttpError } = require("../utils/HttpError");

exports.listModules = asyncHandler(async (req, res) => {
  const modules = await Module.find({ course: req.params.courseId })
    .populate("lessons")
    .sort({ order: 1, createdAt: 1 });
  res.status(200).json({ data: modules });
});

exports.createModule = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.body.course);
  if (!course) {
    throw new HttpError(404, "Course not found");
  }

  const module = await Module.create(req.body);
  course.modules.push(module._id);
  await course.save();
  res.status(201).json({ data: module });
});

exports.getModule = asyncHandler(async (req, res) => {
  const module = await Module.findById(req.params.id).populate("lessons");
  if (!module) {
    throw new HttpError(404, "Module not found");
  }
  res.status(200).json({ data: module });
});

exports.updateModule = asyncHandler(async (req, res) => {
  const module = await Module.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!module) {
    throw new HttpError(404, "Module not found");
  }
  res.status(200).json({ data: module });
});

exports.deleteModule = asyncHandler(async (req, res) => {
  const module = await Module.findById(req.params.id);
  if (!module) {
    throw new HttpError(404, "Module not found");
  }

  await Lesson.deleteMany({ module: module._id });
  await Course.updateOne(
    { _id: module.course },
    { $pull: { modules: module._id } }
  );
  await module.deleteOne();
  res.status(204).send();
});
