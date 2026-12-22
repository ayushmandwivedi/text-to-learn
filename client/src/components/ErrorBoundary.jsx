import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <main className="auth-page">
          <section className="auth-card" role="alert">
            <p className="eyebrow">Application error</p>
            <h1>Something went wrong</h1>
            <p>{this.state.error.message}</p>
            <button
              className="primary-link"
              type="button"
              onClick={() => window.location.assign("/")}
            >
              Reload application
            </button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}
