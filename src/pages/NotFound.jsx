
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="auth-page">
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 80, marginBottom: 8 }}>📭</div>
        <h1 style={{ fontSize: 72, fontWeight: 800, color: "var(--accent)", margin: "0 0 8px" }}>
          404
        </h1>
        <h2 style={{ color: "var(--primary)", marginBottom: 12 }}>Page Not Found</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: 28 }}>
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <button className="btn-accent">🏠 Back to Home</button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
