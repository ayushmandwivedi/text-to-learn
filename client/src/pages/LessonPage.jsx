import { useRef } from "react";

import { useParams } from "react-router-dom";

import LessonRenderer from "../components/LessonRenderer";
import HinglishAudioPlayer from "../components/HinglishAudioPlayer";
import LessonPDFExporter from "../components/LessonPDFExporter";

export default function LessonPage() {
  const { courseId, moduleIndex, lessonIndex } = useParams();
  const exportRef = useRef(null);
  const sampleContent = [
    { type: "heading", level: 2, text: "Lesson overview" },
    {
      type: "paragraph",
      text: "This lesson introduces the generated learning sequence. Once AI generation is connected, this content will come directly from the lesson JSON."
    },
    {
      type: "code",
      language: "javascript",
      text: "const lesson = \"Text to Learn\";\nconsole.log(lesson);"
    },
    { type: "video", query: "Structured online course lesson tutorial" },
    {
      type: "mcq",
      question: "What is the purpose of a structured lesson?",
      options: [
        "To present information in a logical sequence",
        "To remove all examples",
        "To hide lesson objectives"
      ],
      answer: 0,
      explanation: "A structured lesson organizes concepts progressively."
    }
  ];
  return (
    <section className="page-card">
      <p className="eyebrow">Lesson viewer</p>
      <h1>Lesson {Number(lessonIndex) + 1}</h1>
      <p>
        Course <code>{courseId}</code>, module {Number(moduleIndex) + 1}.
      </p>
      <div ref={exportRef} className="lesson-export-surface">
        <LessonRenderer content={sampleContent} />
      </div>
      <LessonPDFExporter
        targetRef={exportRef}
        filename={`lesson-${courseId}-${Number(moduleIndex) + 1}-${Number(lessonIndex) + 1}.pdf`}
      />
      <HinglishAudioPlayer
        text={sampleContent
          .filter((block) => block.type === "heading" || block.type === "paragraph")
          .map((block) => block.text)
          .join(" ")}
      />
    </section>
  );
}
