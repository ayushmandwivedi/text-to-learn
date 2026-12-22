import PromptForm from "../components/PromptForm";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { useAppContext } from "../context/AppContext";

export default function HomePage() {
  const { isGenerating, setIsGenerating, error } = useAppContext();

  function handleGenerate(topic) {
    setIsGenerating(true);
    window.setTimeout(() => setIsGenerating(false), 700);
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
    </section>
  );
}
