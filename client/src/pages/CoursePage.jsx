import { Link, useParams } from "react-router-dom";

export default function CoursePage() {
  const { id } = useParams();
  return (
    <section className="page-card">
      <p className="eyebrow">Course overview</p>
      <h1>Generated course</h1>
      <p>Course details for <code>{id}</code> will appear after AI generation is connected.</p>
      <Link className="primary-link" to={`/courses/${id}/module/0/lesson/0`}>
        Open first lesson
      </Link>
    </section>
  );
}
