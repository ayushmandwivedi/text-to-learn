const express = require("express");

const {
  listCourses,
  listUserCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse
} = require("../controllers/courseController");
const { validateObjectId } = require("../middlewares/validateObjectId");
const { verifyAccessToken, attachUser } = require("../middlewares/auth0");

const router = express.Router();

router.get("/", listCourses);
router.post("/", verifyAccessToken, attachUser, createCourse);
router.get("/:id", validateObjectId, getCourse);
router.patch("/:id", verifyAccessToken, attachUser, validateObjectId, updateCourse);
router.delete("/:id", verifyAccessToken, attachUser, validateObjectId, deleteCourse);

module.exports = router;
