
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addFavorite,
  removeFavorite,
  selectFavorites
} from "../features/favorites/favoritesSlice";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

const SPINE_COLORS = {
  Fiction:      "spine-Fiction",
  Biography:    "spine-Biography",
  "Self Help":  "spine-Self Help",
  Finance:      "spine-Finance",
  History:      "spine-History",
  Fantasy:      "spine-Fantasy",
  Dystopia:     "spine-Dystopia",
  Technology:   "spine-Technology",
  Business:     "spine-Business",
  Productivity: "spine-Productivity"
};

function BookCard({ book, onDeleted }) {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { user }  = useAuth();

  const favorites  = useSelector(selectFavorites);
  const isFavorite = favorites.some((item) => item.id === book.id);
  const isAdmin    = user?.role === "admin";
  const spineClass = SPINE_COLORS[book.category] || "spine-default";

  const handleFavorite = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (isFavorite) {
      dispatch(removeFavorite(book.id));
    } else {
      dispatch(addFavorite(book));
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${book.title}"? This cannot be undone.`)) return;
    try {
      await API.delete(`/books/${book.id}`);
      if (onDeleted) onDeleted(book.id);
      else window.location.reload();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete book.");
    }
  };

  return (
    <div className="book-card">
      <div className={`book-card-spine ${spineClass}`}></div>

      <div className="book-card-body">
        <h3>{book.title}</h3>
        <p className="book-author">by {book.author}</p>

        <div className="book-card-badges">
          <span className="badge badge-category">{book.category}</span>
          <span className={`badge ${book.available ? "badge-available" : "badge-unavailable"}`}>
            {book.available ? "✅ Available" : "❌ Borrowed"}
          </span>
        </div>
      </div>

      <div className="book-card-actions">
        <Link to={`/books/${book.id}`}>
          <button className="btn-sm">View Details</button>
        </Link>

        <button className="btn-sm btn-ghost" onClick={handleFavorite}>
          {isFavorite ? "❤️" : "🤍"}
        </button>

        {isAdmin && (
          <>
            <Link to={`/edit-book/${book.id}`}>
              <button className="btn-sm btn-outline">Edit</button>
            </Link>
            <button className="btn-sm btn-danger" onClick={handleDelete}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default BookCard;
