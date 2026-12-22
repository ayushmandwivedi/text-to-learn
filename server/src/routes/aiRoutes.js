const express = require("express");

const aiController = require("../controllers/aiController");

const router = express.Router();

router.post("/generate-course", aiController.generateCourse);
router.post("/generate-lesson", aiController.generateLesson);

module.exports = router;
