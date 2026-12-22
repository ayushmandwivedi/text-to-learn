import { useState } from "react";

import { API_BASE_URL } from "../utils/api";

export default function HinglishAudioPlayer({ text }) {
  const [audioUrl, setAudioUrl] = useState("");
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateAudio() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/tts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voiceName: "Kore" })
      });
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body?.error?.message || "Audio generation failed");
      }
      const bytes = Uint8Array.from(atob(body.data.base64), (character) =>
        character.charCodeAt(0)
      );
      const blob = new Blob([bytes], { type: body.data.mimeType || "audio/wav" });
      setAudioUrl(URL.createObjectURL(blob));
      setTranslation(body.data.hinglishText);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="audio-player" aria-label="Hinglish lesson audio">
      <button type="button" onClick={generateAudio} disabled={loading}>
        {loading ? "Generating Hinglish audio..." : "Generate Hinglish audio"}
      </button>
      {error && <p className="audio-error" role="alert">{error}</p>}
      {translation && <p className="translation-text">{translation}</p>}
      {audioUrl && <audio controls src={audioUrl}>Your browser does not support audio playback.</audio>}
    </section>
  );
}
