const Course = require("../models/Course");
const Module = require("../models/Module");
const Lesson = require("../models/Lesson");
const { asyncHandler } = require("../utils/asyncHandler");
const { HttpError } = require("../utils/HttpError");

exports.listCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 });
  res.status(200).json({ data: courses });
});

exports.listUserCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({ creator: req.user.sub }).sort({ createdAt: -1 });
  res.status(200).json({ data: courses });
});

exports.getCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).populate({
    path: "modules",
    populate: { path: "lessons" }
  });
  if (!course) {
    throw new HttpError(404, "Course not found");
  }
  res.status(200).json({ data: course });
});

exports.createCourse = asyncHandler(async (req, res) => {
  const course = await Course.create({
    ...req.body,
    creator: req.user?.sub || req.body.creator
  });
  res.status(201).json({ data: course });
});

exports.updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!course) {
    throw new HttpError(404, "Course not found");
  }
  res.status(200).json({ data: course });
});

exports.deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    throw new HttpError(404, "Course not found");
  }
  const moduleIds = await Module.find({ course: course._id }).distinct("_id");
  await Lesson.deleteMany({ module: { $in: moduleIds } });
  await Module.deleteMany({ course: course._id });
  await course.deleteOne();
  res.status(204).send();
});
