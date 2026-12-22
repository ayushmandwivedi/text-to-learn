const express = require("express");

const {
  getLesson,
  createLesson,
  updateLesson
} = require("../controllers/lessonController");
const { validateObjectId } = require("../middlewares/validateObjectId");

const router = express.Router();

router.post("/", createLesson);
router.get("/:id", validateObjectId, getLesson);
router.patch("/:id", validateObjectId, updateLesson);

module.exports = router;
