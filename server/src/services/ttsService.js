async function translateToHinglish(text) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const error = new Error("GEMINI_API_KEY is not configured");
    error.statusCode = 503;
    throw error;
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const prompt =
    "Translate the following English lesson text into natural Hinglish for a student with partial English fluency. " +
    "Use Romanized Hindi mixed naturally with English technical terms. Preserve code names and technical concepts. " +
    "Return translated text only.\n\n" +
    text;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        generationConfig: { temperature: 0.3 },
        contents: [{ role: "user", parts: [{ text: prompt }] }]
      })
    }
  );
  if (!response.ok) {
    const error = new Error(`Gemini translation returned ${response.status}`);
    error.statusCode = 502;
    throw error;
  }
  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
}

async function generateSpeech(text, voiceName = "Kore") {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const error = new Error("GEMINI_API_KEY is not configured");
    error.statusCode = 503;
    throw error;
  }

  const model = process.env.GEMINI_TTS_MODEL || "gemini-2.5-flash-preview-tts";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName }
          }
        },
        contents: [{ role: "user", parts: [{ text }] }]
      })
    }
  );
  if (!response.ok) {
    const error = new Error(`Gemini TTS returned ${response.status}`);
    error.statusCode = 502;
    throw error;
  }
  const data = await response.json();
  const audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  if (!audio?.data) {
    const error = new Error("Gemini TTS did not return audio data");
    error.statusCode = 502;
    throw error;
  }
  return {
    mimeType: audio.mimeType || "audio/wav",
    base64: audio.data
  };
}

module.exports = { translateToHinglish, generateSpeech };
