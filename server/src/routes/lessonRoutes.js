const express = require("express");

const {
  getLesson,
  createLesson,
  updateLesson,
  deleteLesson
} = require("../controllers/lessonController");
const { validateObjectId } = require("../middlewares/validateObjectId");
const { verifyAccessToken, attachUser } = require("../middlewares/auth0");

const router = express.Router();

router.post("/", verifyAccessToken, attachUser, createLesson);
router.get("/:id", validateObjectId, getLesson);
router.patch("/:id", verifyAccessToken, attachUser, validateObjectId, updateLesson);
router.delete("/:id", verifyAccessToken, attachUser, validateObjectId, deleteLesson);

module.exports = router;
