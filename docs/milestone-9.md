# Milestone 9 - YouTube Video Integration

## Goal

Resolve lesson video search queries to embeddable YouTube videos through a secure backend endpoint.

## Implemented

- `GET /api/youtube?query=...`
- YouTube Data API v3 search parameters
- Video type filtering
- Embeddable-video filtering
- Three-result lookup limit
- Server-side 30-minute query cache
- Video ID and embed URL response fields
- Missing and invalid API configuration handling
- `VideoBlock` backend lookup with loading/error feedback
- Embedded YouTube iframe rendering

## Configuration

Set `YOUTUBE_API_KEY` in `server/.env`.

## Acceptance Criteria

- [x] Video search query is extracted from lesson JSON
- [x] API key remains server-side
- [x] Search endpoint uses `q`, `type=video`, `videoEmbeddable=true`, and `maxResults=3`
- [x] Top result supplies the embedded video ID
- [x] Repeated searches use server cache
- [x] Frontend renders a YouTube iframe
- [x] Missing key and missing query return clear errors

## Next Milestone

Milestone 10 will add Hinglish translation and text-to-speech audio.
