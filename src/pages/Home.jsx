
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Spinner from "../components/Spinner";

function Home() {
  const [stats, setStats] = useState({ total: 0, available: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [booksRes, usersRes] = await Promise.all([
          API.get("/books"),
          API.get("/users")
        ]);
        const books = booksRes.data;
        setStats({
          total: books.length,
          available: books.filter((b) => b.available).length,
          users: usersRes.data.length
        });
      } catch (err) {
        console.error("Failed to load stats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        <h1>Your Digital Library, Reimagined</h1>
        <p>
          Discover thousands of books across every genre. Borrow, return,
          and manage your reading journey — all in one place.
        </p>
        <div className="hero-actions">
          <Link to="/books" className="btn-hero">📚 Explore Books</Link>
          <Link to="/register" className="btn-hero-outline">Join Free →</Link>
        </div>
      </section>

      {/* Stats */}
      {loading ? (
        <Spinner text="Loading library stats..." />
      ) : (
        <div className="home-stats">
          <div className="home-stat-card">
            <div className="stat-icon">📖</div>
            <div className="stat-num">{stats.total}</div>
            <div className="stat-label">Total Books</div>
          </div>
          <div className="home-stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-num">{stats.available}</div>
            <div className="stat-label">Available Now</div>
          </div>
          <div className="home-stat-card">
            <div className="stat-icon">🔖</div>
            <div className="stat-num">{stats.total - stats.available}</div>
            <div className="stat-label">Currently Borrowed</div>
          </div>
          <div className="home-stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-num">{stats.users}</div>
            <div className="stat-label">Registered Members</div>
          </div>
        </div>
      )}

      {/* Features */}
      <div className="features">
        <div className="feature-card">
          <div className="feat-icon">🔍</div>
          <h3>Search & Discover</h3>
          <p>Filter books by title, author, or category. Find your next read in seconds.</p>
        </div>
        <div className="feature-card">
          <div className="feat-icon">📖</div>
          <h3>Borrow Books</h3>
          <p>Borrow available books instantly and track all your borrowing history.</p>
        </div>
        <div className="feature-card">
          <div className="feat-icon">❤️</div>
          <h3>Favorites List</h3>
          <p>Save books you love to your personal favorites list, persisted across sessions.</p>
        </div>
        <div className="feature-card">
          <div className="feat-icon">🛠️</div>
          <h3>Admin Control</h3>
          <p>Admins can add, edit, delete books and manage all borrowing activity.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
