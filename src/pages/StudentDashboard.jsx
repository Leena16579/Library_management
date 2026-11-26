
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";

function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [books,      setBooks]      = useState([]);
  const [borrowings, setBorrowings] = useState([]);
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bRes, brRes] = await Promise.all([
          API.get("/books"),
          API.get("/borrowings")
        ]);
        setBooks(bRes.data);
        setBorrowings(
          brRes.data.filter(
            (item) =>
              String(item.userId) === String(user.id) &&
              item.status === "Borrowed"
          )
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user.id]);

  const handleLogout = () => { logout(); navigate("/login"); };

  const available = books.filter((b) => b.available).length;

  return (
    <div className="dashboard">
      {/* Welcome */}
      <div className="dashboard-welcome">
        <h2>👋 Student Dashboard</h2>
        <p>Welcome, <strong>{user?.name}</strong>! Explore your reading journey.</p>
      </div>

      {loading ? (
        <Spinner text="Loading your dashboard..." />
      ) : (
        <>
          {/* Stats */}
          <div className="dashboard-stats">
            <div className="stat-card">
              <span className="stat-icon">📚</span>
              <h3>{books.length}</h3>
              <p>Total Books</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon">✅</span>
              <h3>{available}</h3>
              <p>Available Now</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon">📖</span>
              <h3>{borrowings.length}</h3>
              <p>My Active Borrows</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="section-title">⚡ Quick Actions</div>
          <div className="dashboard-actions">
            <Link to="/books"><button>📚 Browse Books</button></Link>
            <Link to="/my-borrowings"><button className="btn-outline">📋 My Borrowings</button></Link>
            <Link to="/favorites"><button className="btn-outline">❤️ My Favorites</button></Link>
            <button className="btn-ghost" onClick={handleLogout}>Logout</button>
          </div>

          {/* Active Borrowings Preview */}
          {borrowings.length > 0 && (
            <>
              <div className="section-title">📖 Currently Borrowed</div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Book Title</th>
                      <th>Borrowed On</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrowings.map((item) => (
                      <tr key={item.id}>
                        <td><strong>{item.bookTitle}</strong></td>
                        <td>
                          {new Date(item.borrowDate).toLocaleDateString("en-IN", {
                            day: "2-digit", month: "short", year: "numeric"
                          })}
                        </td>
                        <td>
                          <span className="status-badge unavailable">📖 Borrowed</span>
                        </td>
                        <td>
                          <Link to="/my-borrowings">
                            <button className="btn-sm">Return</button>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {borrowings.length === 0 && (
            <div className="alert alert-info mt-2">
              You have no active borrowings. <Link to="/books" style={{ color: "inherit", fontWeight: 700 }}>Browse books →</Link>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default StudentDashboard;
