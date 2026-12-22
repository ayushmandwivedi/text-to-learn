import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <Link className="primary-link" to="/">
          Return home
        </Link>
      </section>
    </main>
  );
}
