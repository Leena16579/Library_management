
import { useDispatch, useSelector } from "react-redux";
import { removeFavorite, selectFavorites } from "../features/favorites/favoritesSlice";
import { Link } from "react-router-dom";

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

function Favorites() {
  const favorites = useSelector(selectFavorites);
  const dispatch  = useDispatch();

  return (
    <div className="page">
      <div className="page-header">
        <h2>❤️ My Favorites</h2>
        <p>Books you've saved for later — {favorites.length} book{favorites.length !== 1 ? "s" : ""}.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🤍</div>
          <h3>No favorites yet</h3>
          <p>Tap the ❤️ icon on any book card to save it here.</p>
          <Link to="/books" style={{ marginTop: 16, display: "inline-block" }}>
            <button>Browse Books</button>
          </Link>
        </div>
      ) : (
        <div className="book-list">
          {favorites.map((book) => (
            <div className="book-card" key={book.id}>
              <div className={`book-card-spine ${SPINE_COLORS[book.category] || "spine-default"}`}></div>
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
                <button
                  className="btn-sm btn-danger"
                  onClick={() => dispatch(removeFavorite(book.id))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
