export default function VideoBlock({ query, videoId }) {
  return (
    <section className="video-block" aria-label="Lesson video">
      {videoId ? (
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
          <small>Video lookup is configured in Milestone 9.</small>
        </div>
      )}
    </section>
  );
}
