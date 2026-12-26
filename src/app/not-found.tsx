import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap empty">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="muted">That address does not exist or has moved.</p>
      <p className="actions">
        <Link className="btn primary" href="/">
          Back to the home page
        </Link>
      </p>
    </div>
  );
}
