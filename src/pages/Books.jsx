
import { useEffect, useState } from "react";
import API from "../services/api";
import BookCard from "../components/BookCard";
import Spinner from "../components/Spinner";

const ALL_CATEGORIES = "All";

function Books() {
  const [books,    setBooks]    = useState([]);
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [filter,   setFilter]   = useState("all"); // all | available | borrowed
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");

  useEffect(() => { fetchBooks(); }, []);

  const fetchBooks = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      setError("Could not load books. Make sure the JSON server is running on port 3000.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleted = (id) => setBooks((prev) => prev.filter((b) => b.id !== id));

  const categories = [ALL_CATEGORIES, ...new Set(books.map((b) => b.category))];

  const filtered = books.filter((book) => {
    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === ALL_CATEGORIES || book.category === category;
    const matchFilter =
      filter === "all" ||
      (filter === "available" && book.available) ||
      (filter === "borrowed" && !book.available);
    return matchSearch && matchCategory && matchFilter;
  });

  return (
    <div className="page">
      <div className="page-header">
        <h2>Browse Books</h2>
        <p>Explore our complete library collection.</p>
      </div>

      {/* Toolbar */}
      <div className="books-toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="available">Available Only</option>
          <option value="borrowed">Borrowed Only</option>
        </select>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-error mb-2">⚠️ {error}</div>
      )}

      {/* Results count */}
      {!loading && !error && (
        <p className="books-count">
          Showing <strong>{filtered.length}</strong> of {books.length} books
        </p>
      )}

      {/* Content */}
      {loading ? (
        <Spinner text="Loading books..." />
      ) : (
        <div className="book-list">
          {filtered.length > 0 ? (
            filtered.map((book) => (
              <BookCard key={book.id} book={book} onDeleted={handleDeleted} />
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No books found</h3>
              <p>Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Books;
