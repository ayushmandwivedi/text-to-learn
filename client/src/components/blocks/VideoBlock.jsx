import { useEffect, useState } from "react";

import { API_BASE_URL } from "../../utils/api";

export default function VideoBlock({ query, videoId }) {
  const [resolvedVideoId, setResolvedVideoId] = useState(videoId || "");
  const [searchError, setSearchError] = useState("");

  useEffect(() => {
    if (videoId || !query) return;
    let active = true;
    fetch(`${API_BASE_URL}/api/youtube?query=${encodeURIComponent(query)}`)
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) {
          throw new Error(body?.error?.message || "Video search failed");
        }
        return body;
      })
      .then((body) => {
        if (active) setResolvedVideoId(body.videoId || "");
      })
      .catch((error) => {
        if (active) setSearchError(error.message);
      });
    return () => {
      active = false;
    };
  }, [query, videoId]);

  return (
    <section className="video-block" aria-label="Lesson video">
      {resolvedVideoId ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={query || "Lesson video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div className="video-placeholder">
          <span>YouTube video</span>
          <strong>{query || "Relevant lesson video"}</strong>
          <small>{searchError || "Looking for an educational video..."}</small>
        </div>
      )}
    </section>
  );
}
