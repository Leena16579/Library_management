
import { useEffect, useState } from "react";
import API from "../services/api";
import Spinner from "../components/Spinner";

function ManageUsers() {
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState("");
  const [message, setMessage] = useState(null);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (u) => {
    if (!window.confirm(`Delete user "${u.name}" (${u.email})?`)) return;
    try {
      await API.delete(`/users/${u.id}`);
      setMessage({ type: "success", text: `User "${u.name}" deleted.` });
      fetchUsers();
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to delete user." });
    }
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const students = users.filter((u) => u.role === "student").length;
  const admins   = users.filter((u) => u.role === "admin").length;

  return (
    <div className="page">
      <div className="page-header">
        <h2>👥 Manage Users</h2>
        <p>View and manage all registered library members.</p>
      </div>

      {/* Stats row */}
      <div className="dashboard-stats" style={{ maxWidth: 500, marginBottom: 24 }}>
        <div className="stat-card">
          <span className="stat-icon">👥</span>
          <h3>{users.length}</h3>
          <p>Total Users</p>
        </div>
        <div className="stat-card">
          <span className="stat-icon">👨‍🎓</span>
          <h3>{students}</h3>
          <p>Students</p>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🛠️</span>
          <h3>{admins}</h3>
          <p>Admins</p>
        </div>
      </div>

      {message && (
        <div className={`alert alert-${message.type} mb-2`}>{message.text}</div>
      )}

      {/* Search */}
      <div className="books-toolbar" style={{ marginBottom: 16 }}>
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <Spinner text="Loading users..." />
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", padding: "32px", color: "var(--text-muted)" }}>
                    No users found.
                  </td>
                </tr>
              ) : (
                filtered.map((u, i) => (
                  <tr key={u.id}>
                    <td style={{ color: "var(--text-muted)" }}>{i + 1}</td>
                    <td><strong>{u.name}</strong></td>
                    <td>{u.email}</td>
                    <td>
                      <span
                        className={`badge ${
                          u.role === "admin" ? "user-role-admin" : "user-role-student"
                        }`}
                      >
                        {u.role === "admin" ? "🛠️ Admin" : "👨‍🎓 Student"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-sm btn-danger"
                        onClick={() => handleDelete(u)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ManageUsers;
