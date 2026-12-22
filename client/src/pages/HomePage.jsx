import { useState } from "react";

import PromptForm from "../components/PromptForm";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { useAppContext } from "../context/AppContext";
import { API_BASE_URL } from "../utils/api";

export default function HomePage() {
  const { isGenerating, setIsGenerating, error, setError } = useAppContext();
  const [generatedCourse, setGeneratedCourse] = useState(null);

  async function handleGenerate(topic) {
    setIsGenerating(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/generate-course`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic })
      });
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body?.error?.message || "Course generation failed");
      }
      setGeneratedCourse(body.data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <section className="hero">
      <p className="eyebrow">AI-powered learning</p>
      <h1>Turn any topic into a structured course.</h1>
      <p className="hero-copy">
        Generate modules, lessons, code examples, videos, quizzes, and
        multilingual explanations from a single prompt.
      </p>
      <PromptForm onSubmit={handleGenerate} />
      {isGenerating && <LoadingSpinner label="Creating your course..." />}
      <ErrorMessage message={error} />
      {generatedCourse && (
        <section className="course-preview" aria-live="polite">
          <p className="eyebrow">Generated course</p>
          <h2>{generatedCourse.title}</h2>
          <p>{generatedCourse.description}</p>
          {generatedCourse.modules.map((module, moduleIndex) => (
            <article className="preview-module" key={`${module.title}-${moduleIndex}`}>
              <h3>{moduleIndex + 1}. {module.title}</h3>
              <ol>
                {module.lessons.map((lesson, lessonIndex) => (
                  <li key={`${lesson.title}-${lessonIndex}`}>{lesson.title}</li>
                ))}
              </ol>
            </article>
          ))}
          {generatedCourse._generation?.mode === "template" && (
            <p className="generation-note">
              Template outline used because no Gemini API key is configured.
            </p>
          )}
        </section>
      )}
    </section>
  );
}
