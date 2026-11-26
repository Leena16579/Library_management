
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const CATEGORIES = [
  "Fiction", "Self Help", "Biography", "Finance", "History",
  "Fantasy", "Dystopia", "Technology", "Business", "Productivity", "Other"
];

function AddBook() {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "", author: "", category: "", description: "", available: true
  });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBook({ ...book, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!book.category) {
      setError("Please select a category.");
      return;
    }

    setLoading(true);
    try {
      await API.post("/books", book);
      navigate("/books");
    } catch (err) {
      console.error(err);
      setError("Failed to add book. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="form-card" style={{ maxWidth: 540 }}>
        <div className="form-card-header">
          <h2>Add New Book</h2>
          <p>Fill in the details to add a book to the library.</p>
        </div>

        <div className="form-card-body">
          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Book Title *</label>
              <input
                name="title"
                placeholder="e.g. The Alchemist"
                value={book.title}
                onChange={handleChange}
                required
                autoFocus
              />
            </div>

            <div className="form-group">
              <label>Author *</label>
              <input
                name="author"
                placeholder="e.g. Paulo Coelho"
                value={book.author}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={book.category} onChange={handleChange} required>
                <option value="">— Select a category —</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                placeholder="Write a brief description of the book…"
                value={book.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group flex items-center gap-2" style={{ marginBottom: 24 }}>
              <input
                type="checkbox"
                id="available"
                name="available"
                checked={book.available}
                onChange={handleChange}
                style={{ width: "auto", margin: 0 }}
              />
              <label htmlFor="available" style={{ margin: 0, fontWeight: 400 }}>
                Mark as available immediately
              </label>
            </div>

            <div className="flex gap-2">
              <button type="submit" disabled={loading}>
                {loading ? "Adding…" : "✅ Add Book"}
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => navigate("/books")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddBook;
