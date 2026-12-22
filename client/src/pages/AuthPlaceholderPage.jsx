import { Link } from "react-router-dom";

export default function AuthPlaceholderPage({ mode }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Authentication</p>
        <h1>{mode}</h1>
        <p>Auth0 integration will be configured in Milestone 4.</p>
        <Link className="primary-link" to="/">
          Back to home
        </Link>
      </section>
    </main>
  );
}
