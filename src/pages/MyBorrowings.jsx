
import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";

function MyBorrowings() {
  const { user } = useAuth();
  const [borrowings, setBorrowings] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [message,    setMessage]    = useState(null);
  const [tab,        setTab]        = useState("active"); // active | history

  const fetchBorrowings = async () => {
    try {
      const res = await API.get("/borrowings");
      setBorrowings(
        res.data.filter((item) => String(item.userId) === String(user.id))
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBorrowings(); }, [user.id]);

  const handleReturn = async (item) => {
    if (!window.confirm(`Return "${item.bookTitle}"?`)) return;
    try {
      await API.patch(`/borrowings/${item.id}`, {
        status: "Returned",
        returnDate: new Date().toISOString()
      });
      await API.patch(`/books/${item.bookId}`, { available: true });
      setMessage({ type: "success", text: `"${item.bookTitle}" returned successfully!` });
      fetchBorrowings();
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to return book. Please try again." });
    }
  };

  const fmt = (iso) =>
    iso ? new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric"
    }) : "—";

  const active  = borrowings.filter((b) => b.status === "Borrowed");
  const history = borrowings.filter((b) => b.status === "Returned");

  return (
    <div className="page">
      <div className="page-header">
        <h2>My Borrowings</h2>
        <p>Track all your borrowed and returned books.</p>
      </div>

      {message && (
        <div className={`alert alert-${message.type} mb-2`}>{message.text}</div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-2">
        <button
          className={tab === "active" ? "btn-accent" : "btn-ghost"}
          onClick={() => setTab("active")}
        >
          Active ({loading ? "…" : active.length})
        </button>
        <button
          className={tab === "history" ? "" : "btn-ghost"}
          onClick={() => setTab("history")}
        >
          History ({loading ? "…" : history.length})
        </button>
      </div>

      {loading ? (
        <Spinner text="Loading your borrowings..." />
      ) : (
        <>
          {tab === "active" && (
            active.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>No active borrowings</h3>
                <p>You haven't borrowed any books yet.</p>
              </div>
            ) : (
              <div className="book-list">
                {active.map((item) => (
                  <div className="book-card" key={item.id}>
                    <div className="book-card-spine spine-Fiction"></div>
                    <div className="book-card-body">
                      <h3>{item.bookTitle}</h3>
                      <div className="book-card-badges">
                        <span className="status-badge unavailable">📖 Borrowed</span>
                      </div>
                      <p className="text-muted text-sm mt-1">
                        📅 Borrowed on: <strong>{fmt(item.borrowDate)}</strong>
                      </p>
                    </div>
                    <div className="book-card-actions">
                      <button className="btn-sm btn-success" onClick={() => handleReturn(item)}>
                        ↩ Return Book
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {tab === "history" && (
            history.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No return history yet</h3>
                <p>Your returned books will appear here.</p>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Book Title</th>
                      <th>Borrowed On</th>
                      <th>Returned On</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item) => (
                      <tr key={item.id}>
                        <td><strong>{item.bookTitle}</strong></td>
                        <td>{fmt(item.borrowDate)}</td>
                        <td>{fmt(item.returnDate)}</td>
                        <td>
                          <span className="status-badge available">✅ Returned</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}
        </>
      )}
    </div>
  );
}

export default MyBorrowings;
