const express = require("express");

const ttsController = require("../controllers/ttsController");

const router = express.Router();

router.post("/", ttsController.generateTts);

module.exports = router;
