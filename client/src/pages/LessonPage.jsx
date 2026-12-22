import { useParams } from "react-router-dom";

export default function LessonPage() {
  const { courseId, moduleIndex, lessonIndex } = useParams();
  return (
    <section className="page-card">
      <p className="eyebrow">Lesson viewer</p>
      <h1>Lesson {Number(lessonIndex) + 1}</h1>
      <p>
        Course <code>{courseId}</code>, module {Number(moduleIndex) + 1}.
      </p>
      <p>Structured lesson blocks will be rendered in Milestone 6.</p>
    </section>
  );
}
