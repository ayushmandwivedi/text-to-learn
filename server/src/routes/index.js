const express = require("express");

const healthRoutes = require("./healthRoutes");
const courseRoutes = require("./courseRoutes");
const lessonRoutes = require("./lessonRoutes");
const moduleRoutes = require("./moduleRoutes");
const aiRoutes = require("./aiRoutes");
const youtubeRoutes = require("./youtubeRoutes");
const ttsRoutes = require("./ttsRoutes");
const { createCourse, listUserCourses } = require("../controllers/courseController");
const { verifyAccessToken, attachUser } = require("../middlewares/auth0");

const router = express.Router();

router.use("/health", healthRoutes);
router.use("/courses", courseRoutes);
router.use("/lessons", lessonRoutes);
router.use("/modules", moduleRoutes);
router.use("/", aiRoutes);
router.use("/youtube", youtubeRoutes);
router.use("/tts", ttsRoutes);
router.post("/save-course", verifyAccessToken, attachUser, createCourse);
router.get("/user-courses", verifyAccessToken, attachUser, listUserCourses);

module.exports = router;
