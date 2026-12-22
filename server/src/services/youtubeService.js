const videoCache = new Map();
const CACHE_TTL_MS = 30 * 60 * 1000;

async function searchVideos(query) {
  const normalizedQuery = query.trim();
  if (!normalizedQuery) {
    throw new Error("Video search query is required");
  }

  const cached = videoCache.get(normalizedQuery);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.value;
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    const error = new Error("YOUTUBE_API_KEY is not configured");
    error.statusCode = 503;
    throw error;
  }

  const params = new URLSearchParams({
    key: apiKey,
    q: normalizedQuery,
    maxResults: "3",
    type: "video",
    videoEmbeddable: "true",
    part: "snippet"
  });
  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/search?${params}`
  );
  if (!response.ok) {
    const error = new Error(`YouTube API returned ${response.status}`);
    error.statusCode = 502;
    throw error;
  }

  const data = await response.json();
  const videos = (data.items || [])
    .filter((item) => item.id?.videoId)
    .map((item) => ({
      videoId: item.id.videoId,
      title: item.snippet?.title,
      thumbnail: item.snippet?.thumbnails?.medium?.url,
      embedUrl: `https://www.youtube.com/embed/${item.id.videoId}`
    }));
  videoCache.set(normalizedQuery, {
    timestamp: Date.now(),
    value: videos
  });
  return videos;
}

module.exports = { searchVideos };
