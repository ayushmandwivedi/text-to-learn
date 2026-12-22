const express = require("express");

const youtubeController = require("../controllers/youtubeController");

const router = express.Router();

router.get("/", youtubeController.searchVideos);

module.exports = router;
