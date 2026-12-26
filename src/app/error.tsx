"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap empty">
      <h1>Something went wrong</h1>
      <p className="muted">The page failed to load. Try again.</p>
      <p className="actions">
        <button type="button" className="btn primary" onClick={reset}>
          Try again
        </button>
        <a className="btn" href="/">
          Home
        </a>
      </p>
    </div>
  );
}
