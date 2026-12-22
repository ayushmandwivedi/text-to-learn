const express = require("express");

const healthRoutes = require("./healthRoutes");
const courseRoutes = require("./courseRoutes");
const lessonRoutes = require("./lessonRoutes");

const router = express.Router();

router.use("/health", healthRoutes);
router.use("/courses", courseRoutes);
router.use("/lessons", lessonRoutes);

module.exports = router;
