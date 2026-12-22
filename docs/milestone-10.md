# Milestone 10 - Hinglish Audio

## Goal

Provide contextual Hinglish translations and text-to-speech playback for lesson content.

## Implemented

- `POST /api/tts`
- English lesson text validation
- Gemini contextual Hinglish translation
- Gemini text-to-speech generation
- Configurable voice name
- Base64 WAV-compatible audio response
- Hinglish text returned with the audio
- Frontend `HinglishAudioPlayer` component
- Browser audio playback and download-ready Blob URL
- Loading and error states

## API Example

```http
POST /api/tts
Content-Type: application/json

{"text":"Artificial intelligence enables machines to learn.","voiceName":"Kore"}
```

## Configuration

Set `GEMINI_API_KEY` in `server/.env`. Optional settings:

```text
GEMINI_MODEL
GEMINI_TTS_MODEL
```

## Acceptance Criteria

- [x] English lesson text is accepted
- [x] Gemini produces contextual Hinglish
- [x] Gemini TTS produces audio
- [x] Voice name is configurable
- [x] Frontend has a Hinglish audio control
- [x] Audio is playable in the lesson viewer
- [x] Missing API configuration returns a clear error

## Next Milestone

Milestone 11 will add lesson PDF export.
