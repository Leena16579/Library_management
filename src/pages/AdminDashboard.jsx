
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";

function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [books,      setBooks]      = useState([]);
  const [borrowings, setBorrowings] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [bTab,       setBTab]       = useState("active"); // active | history

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bRes, brRes] = await Promise.all([
          API.get("/books"),
          API.get("/borrowings")
        ]);
        setBooks(bRes.data);
        setBorrowings(brRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => { logout(); navigate("/login"); };

  const handleAdminReturn = async (item) => {
    if (!window.confirm(`Mark "${item.bookTitle}" as returned?`)) return;
    try {
      await API.patch(`/borrowings/${item.id}`, {
        status: "Returned",
        returnDate: new Date().toISOString()
      });
      await API.patch(`/books/${item.bookId}`, { available: true });

      const [bRes, brRes] = await Promise.all([
        API.get("/books"),
        API.get("/borrowings")
      ]);
      setBooks(bRes.data);
      setBorrowings(brRes.data);
    } catch (err) {
      console.error(err);
      alert("Failed to update return status.");
    }
  };

  const fmt = (iso) =>
    iso ? new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric"
    }) : "—";

  const available   = books.filter((b) => b.available).length;
  const unavailable = books.length - available;
  const active      = borrowings.filter((b) => b.status === "Borrowed");
  const history     = borrowings.filter((b) => b.status === "Returned");

  return (
    <div className="dashboard">
      {/* Welcome */}
      <div className="dashboard-welcome">
        <h2>🛠️ Admin Dashboard</h2>
        <p>Welcome back, <strong>{user?.name}</strong>! Here's your library overview.</p>
      </div>

      {/* Stats */}
      {loading ? (
        <Spinner text="Loading dashboard..." />
      ) : (
        <>
          <div className="dashboard-stats">
            <div className="stat-card">
              <span className="stat-icon">📚</span>
              <h3>{books.length}</h3>
              <p>Total Books</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon">✅</span>
              <h3>{available}</h3>
              <p>Available</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon">📖</span>
              <h3>{unavailable}</h3>
              <p>Borrowed</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon">📋</span>
              <h3>{active.length}</h3>
              <p>Active Loans</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="section-title">⚡ Quick Actions</div>
          <div className="dashboard-actions">
            <Link to="/books"><button>📚 Manage Books</button></Link>
            <Link to="/add-book"><button className="btn-accent">+ Add New Book</button></Link>
            <Link to="/manage-users"><button className="btn-outline">👥 Manage Users</button></Link>
            <button className="btn-ghost" onClick={handleLogout}>Logout</button>
          </div>

          {/* Borrowings Panel */}
          <div className="section-title">📋 Borrowings Management</div>

          {/* Tabs */}
          <div className="flex gap-2 mb-2">
            <button
              className={bTab === "active" ? "btn-accent" : "btn-ghost"}
              onClick={() => setBTab("active")}
            >
              Active ({active.length})
            </button>
            <button
              className={bTab === "history" ? "" : "btn-ghost"}
              onClick={() => setBTab("history")}
            >
              Return History ({history.length})
            </button>
          </div>

          {bTab === "active" && (
            active.length === 0 ? (
              <div className="alert alert-info">No active borrowings right now. 🎉</div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Book</th>
                      <th>Borrow Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {active.map((item) => (
                      <tr key={item.id}>
                        <td><strong>{item.bookTitle}</strong></td>
                        <td>{fmt(item.borrowDate)}</td>
                        <td>
                          <span className="status-badge unavailable">📖 Borrowed</span>
                        </td>
                        <td>
                          <button
                            className="btn-sm btn-success"
                            onClick={() => handleAdminReturn(item)}
                          >
                            ✅ Mark Returned
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}

          {bTab === "history" && (
            history.length === 0 ? (
              <div className="alert alert-info">No return history yet.</div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Book</th>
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

export default AdminDashboard;
