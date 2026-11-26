
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";

const SPINE_COLORS = {
  Fiction:      "#8b5cf6",
  Biography:    "#f59e0b",
  "Self Help":  "#10b981",
  Finance:      "#3b82f6",
  History:      "#ef4444",
  Fantasy:      "#7c3aed",
  Dystopia:     "#64748b",
  Technology:   "#06b6d4",
  Business:     "#f97316",
  Productivity: "#84cc16"
};

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [book,    setBook]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy,    setBusy]    = useState(false);
  const [message, setMessage] = useState(null); // { type, text }

  const fetchBook = async () => {
    try {
      const res = await API.get(`/books/${id}`);
      setBook(res.data);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Could not load book details." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBook(); }, [id]);

  const handleBorrow = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "student") {
      setMessage({ type: "warning", text: "Only students can borrow books." });
      return;
    }
    if (!book.available) {
      setMessage({ type: "error", text: "This book is currently not available." });
      return;
    }

    setBusy(true);
    setMessage(null);

    try {
      await API.post("/borrowings", {
        userId:     user.id,
        bookId:     book.id,
        bookTitle:  book.title,
        borrowDate: new Date().toISOString(),
        status:     "Borrowed"
      });

      await API.patch(`/books/${book.id}`, { available: false });

      setMessage({ type: "success", text: "🎉 Book borrowed successfully! Enjoy your read." });
      await fetchBook();
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to borrow book. Please try again." });
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Spinner text="Loading book details..." />;

  if (!book)
    return (
      <div className="page">
        <div className="alert alert-error">Book not found.</div>
      </div>
    );

  const accent = SPINE_COLORS[book.category] || "#c9a84c";

  return (
    <div className="page">
      <button
        className="btn-ghost btn-sm"
        style={{ marginBottom: 20 }}
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="book-detail">
        <div
          className="book-detail-header"
          style={{ background: `linear-gradient(135deg, #132640, ${accent}44), linear-gradient(135deg, #1e3a5f, #2a4f7c)` }}
        >
          <div
            style={{
              width: 60, height: 60,
              background: accent,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              marginBottom: 16
            }}
          >
            📖
          </div>
          <h1>{book.title}</h1>
          <p className="book-author-lg">by {book.author}</p>
        </div>

        <div className="book-detail-body">
          {/* Feedback */}
          {message && (
            <div className={`alert alert-${message.type}`}>{message.text}</div>
          )}

          {/* Meta */}
          <div className="book-detail-meta">
            <div className="meta-item">
              <div className="meta-label">Category</div>
              <div className="meta-value">{book.category}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Availability</div>
              <div className="meta-value">
                <span className={`status-badge ${book.available ? "available" : "unavailable"}`}>
                  {book.available ? "✅ Available" : "❌ Borrowed"}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="book-description">{book.description}</p>

          {/* Actions */}
          <div className="flex gap-2" style={{ flexWrap: "wrap" }}>
            {user?.role === "student" && (
              <button
                onClick={handleBorrow}
                disabled={!book.available || busy}
                className={book.available ? "btn-accent" : ""}
              >
                {busy
                  ? "Processing..."
                  : book.available
                  ? "📖 Borrow This Book"
                  : "Currently Unavailable"}
              </button>
            )}

            {!user && (
              <button onClick={() => navigate("/login")}>
                Login to Borrow
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
