import { useState } from "react";

import { useAppContext } from "../context/AppContext";

export default function PromptForm({ onSubmit }) {
  const [topic, setTopic] = useState("");
  const { isGenerating, setError } = useAppContext();

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedTopic = topic.trim();
    if (!trimmedTopic) {
      setError("Enter a topic before generating a course.");
      return;
    }
    setError("");
    onSubmit?.(trimmedTopic);
  }

  return (
    <form className="prompt-form" onSubmit={handleSubmit}>
      <label htmlFor="topic">What do you want to learn?</label>
      <div className="prompt-row">
        <input
          id="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder="For example: Introduction to React Hooks"
          disabled={isGenerating}
        />
        <button type="submit" disabled={isGenerating}>
          {isGenerating ? "Generating..." : "Generate course"}
        </button>
      </div>
    </form>
  );
}
