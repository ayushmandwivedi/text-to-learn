const youtubeService = require("../services/youtubeService");
const { asyncHandler } = require("../utils/asyncHandler");
const { HttpError } = require("../utils/HttpError");

exports.searchVideos = asyncHandler(async (req, res) => {
  const query = typeof req.query.query === "string" ? req.query.query.trim() : "";
  if (!query) {
    throw new HttpError(400, "A video search query is required");
  }
  if (query.length > 200) {
    throw new HttpError(400, "Video search query must be 200 characters or fewer");
  }
  const videos = await youtubeService.searchVideos(query);
  res.status(200).json({
    data: videos,
    videoId: videos[0]?.videoId || null,
    embedUrl: videos[0]?.embedUrl || null
  });
});
