export default function Topbar() {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Learning workspace</p>
        <strong>Text to Learn</strong>
      </div>
      <a className="login-link" href="/login">
        Sign in
      </a>
    </header>
  );
}
