import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import "./AdminUserManagement.css";

function AdminUserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { user } = useContext(AuthContext);
  const token = user?.token;

  useEffect(() => {
    if (token) {
      fetchUsers();
    }
  }, [token]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await axios.get("http://localhost:8000/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch users");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      setUpdating(userId);
      setError("");

      const { data } = await axios.put(
        `http://localhost:8000/api/admin/users/${userId}/role`,
        { role: newRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUsers((prev) =>
        prev.map((user) => (user._id === userId ? data : user))
      );

      setSuccess(`User role updated to ${newRole}`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update user role");
      console.error(err);
    } finally {
      setUpdating(null);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to delete ${userName}?`)) {
      return;
    }

    try {
      setDeleting(userId);
      setError("");

      await axios.delete(`http://localhost:8000/api/admin/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers((prev) => prev.filter((user) => user._id !== userId));
      setSuccess(`${userName} has been removed`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete user");
      console.error(err);
    } finally {
      setDeleting(null);
    }
  };

  const handleToggleStatus = async (userId, userName, currentStatus) => {
    try {
      setUpdating(userId);
      setError("");

      const newStatus = !currentStatus;
      const { data } = await axios.put(
        `http://localhost:8000/api/admin/users/${userId}/status`,
        { isActive: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUsers((prev) =>
        prev.map((user) => (user._id === userId ? { ...user, isActive: data.isActive } : user))
      );

      setSuccess(`User ${userName} has been ${newStatus ? "enabled" : "disabled"}`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update user status");
      console.error(err);
    } finally {
      setUpdating(null);
    }
  };

  // Filter users
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  if (loading) {
    return (
      <div className="admin-layout">
        <aside className="admin-sidebar">
            <div className="admin-logo"><span style={{ color: "var(--accent)" }}>SHOP</span>EZ Admin</div>
            <nav className="admin-nav">
                <Link to="/admin" className="admin-nav-link">📊 Dashboard</Link>
                <Link to="/admin/products" className="admin-nav-link">🏷️ Products</Link>
                <Link to="/admin/orders" className="admin-nav-link">📦 Orders</Link>
                <Link to="/admin/users" className="admin-nav-link active">👥 Users</Link>
            </nav>
        </aside>

        <main className="admin-main">
          <div className="admin-header">
            <h1>User Management</h1>
          </div>
          <div className="skeleton-loaders">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="skeleton-row"></div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-layout">
        <aside className="admin-sidebar">
            <div className="admin-logo"><span style={{ color: "var(--accent)" }}>SHOP</span>EZ Admin</div>
            <nav className="admin-nav">
                <Link to="/admin" className="admin-nav-link">📊 Dashboard</Link>
                <Link to="/admin/products" className="admin-nav-link">🏷️ Products</Link>
                <Link to="/admin/orders" className="admin-nav-link">📦 Orders</Link>
                <Link to="/admin/users" className="admin-nav-link active">👥 Users</Link>
            </nav>
        </aside>

        <main className="admin-main" style={{ width: '100%' }}>
          {/* Header */}
          <div className="admin-header">
            <h1>User Management</h1>
            <p className="header-subtitle">{users.length} total users</p>
          </div>

          {/* Alerts */}
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {/* Filters */}
          <div className="filters-section modern-card">
            <div className="filter-group">
              <label htmlFor="search">Search by Name or Email:</label>
              <input
                id="search"
                type="text"
                placeholder="e.g., John Doe or john@email.com"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-group">
              <label htmlFor="role-filter">Filter by Role:</label>
              <select
                id="role-filter"
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="role-select"
              >
                <option value="all">All Roles</option>
                <option value="user">Customer</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="filter-stats">
              <span className="stat-badge">
                Showing {filteredUsers.length} of {users.length} users
              </span>
            </div>
          </div>

          {/* Users Table */}
          {filteredUsers.length === 0 ? (
            <div className="empty-state modern-card">
              <p className="empty-icon">👤</p>
              <p className="empty-text">No users found</p>
            </div>
          ) : (
            <div className="table-wrapper modern-card">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Member Since</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user._id} className="user-row">
                      <td className="cell-name">
                        <div className="user-badge">
                          <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
                          <span className="name">{user.name}</span>
                        </div>
                      </td>

                      <td className="cell-email">{user.email}</td>

                      <td className="cell-role">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user._id, e.target.value)}
                          disabled={updating === user._id}
                          className={`role-select-sm ${
                            user.role === "admin" ? "role-admin" : "role-user"
                          }`}
                        >
                          <option value="user">Customer</option>
                          <option value="admin">Admin</option>
                        </select>
                        {updating === user._id && (
                          <span className="updating">Updating...</span>
                        )}
                      </td>

                      <td className="cell-status">
                        <span className={`status-badge-lbl ${user.isActive !== false ? "status-active" : "status-disabled"}`}>
                          {user.isActive !== false ? "Active" : "Disabled"}
                        </span>
                      </td>

                      <td className="cell-date">
                        {new Date(user.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </td>

                      <td className="cell-actions">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <button
                            className={`btn-status-toggle ${user.isActive !== false ? "btn-disable" : "btn-enable"}`}
                            onClick={() => handleToggleStatus(user._id, user.name, user.isActive !== false)}
                            disabled={updating === user._id}
                            title={user.isActive !== false ? "Disable user" : "Enable user"}
                          >
                            {user.isActive !== false ? "Disable" : "Enable"}
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteUser(user._id, user.name)}
                            disabled={deleting === user._id}
                            title="Delete user"
                          >
                            {deleting === user._id ? "..." : "🗑️"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
    </div>
  );
}

export default AdminUserManagement;
