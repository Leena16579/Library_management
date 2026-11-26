
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isAdmin = user?.role === "admin";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav>
      <NavLink to="/" className="nav-brand">
        <span className="nav-icon">📚</span>
        Library MS
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/books">Books</NavLink>

        {user && <NavLink to="/favorites">❤️ Favorites</NavLink>}

        {user && (
          <NavLink to={isAdmin ? "/admin-dashboard" : "/student-dashboard"}>
            Dashboard
          </NavLink>
        )}

        {isAdmin && (
          <>
            <NavLink to="/add-book">+ Add Book</NavLink>
            <NavLink to="/manage-users">👥 Users</NavLink>
          </>
        )}

        {!isAdmin && user && (
          <NavLink to="/my-borrowings">My Borrowings</NavLink>
        )}

        {!user && (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}

        {user && (
          <>
            <span className="nav-user-badge">
              👤 {user.name}
              <span className="role-pill">{user.role}</span>
            </span>
            <button className="nav-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
