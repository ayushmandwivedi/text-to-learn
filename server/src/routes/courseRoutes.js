const express = require("express");

const {
  listCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse
} = require("../controllers/courseController");
const { validateObjectId } = require("../middlewares/validateObjectId");

const router = express.Router();

router.get("/", listCourses);
router.post("/", createCourse);
router.get("/:id", validateObjectId, getCourse);
router.patch("/:id", validateObjectId, updateCourse);
router.delete("/:id", validateObjectId, deleteCourse);

module.exports = router;
