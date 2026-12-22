const ttsService = require("../services/ttsService");
const { asyncHandler } = require("../utils/asyncHandler");
const { HttpError } = require("../utils/HttpError");

exports.generateTts = asyncHandler(async (req, res) => {
  const text = typeof req.body.text === "string" ? req.body.text.trim() : "";
  if (!text) {
    throw new HttpError(400, "Lesson text is required");
  }
  if (text.length > 5000) {
    throw new HttpError(400, "Lesson text must be 5000 characters or fewer");
  }

  const hinglishText = await ttsService.translateToHinglish(text);
  const audio = await ttsService.generateSpeech(
    hinglishText,
    req.body.voiceName || "Kore"
  );
  res.status(200).json({
    data: {
      hinglishText,
      ...audio
    }
  });
});
