
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import Spinner from "../components/Spinner";

const CATEGORIES = [
  "Fiction", "Self Help", "Biography", "Finance", "History",
  "Fantasy", "Dystopia", "Technology", "Business", "Productivity", "Other"
];

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(true);
  const [saving,  setSaving]  = useState(false);

  useEffect(() => {
    API.get(`/books/${id}`)
      .then((res) => { setBook(res.data); setLoading(false); })
      .catch(() => { setError("Failed to load book."); setLoading(false); });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBook({ ...book, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await API.put(`/books/${id}`, book);
      navigate("/books");
    } catch (err) {
      console.error(err);
      setError("Failed to update book. Please try again.");
      setSaving(false);
    }
  };

  if (loading) return <Spinner text="Loading book…" />;

  if (!book)
    return (
      <div className="page">
        <div className="alert alert-error">Book not found.</div>
      </div>
    );

  return (
    <div className="page">
      <div className="form-card" style={{ maxWidth: 540 }}>
        <div className="form-card-header">
          <h2>Edit Book</h2>
          <p>Update the book details below.</p>
        </div>

        <div className="form-card-body">
          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Book Title *</label>
              <input
                name="title"
                value={book.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Author *</label>
              <input
                name="author"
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
                Mark as available
              </label>
            </div>

            <div className="flex gap-2">
              <button type="submit" disabled={saving}>
                {saving ? "Saving…" : "💾 Save Changes"}
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => navigate(-1)}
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

export default EditBook;
