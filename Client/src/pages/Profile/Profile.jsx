import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import "./Profile.css";

function Profile() {
  const { user: authData, login } = useContext(AuthContext);
  const user = authData?.user;
  const token = authData?.token;

  const [userOrders, setUserOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchUserOrders();
  }, []);

  const fetchUserOrders = async () => {
    try {
      const { data } = await axios.get("http://localhost:8000/api/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserOrders(data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const { data } = await axios.put(
        "http://localhost:8000/api/users/profile",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      
      // Update the AuthContext with the new user data
      if (data) {
          login({ ...authData, user: data });
      }

      setSuccess("Profile updated successfully!");
      setEditMode(false);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    }
  };

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Unknown";

  return (
    <div className="page-container profile-page">
      {/* Profile Header */}
      <div className="profile-header modern-card">
        <div className="profile-avatar">
          <div className="avatar-circle">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
        </div>
        <div className="profile-info">
          <h1 className="profile-title">{user?.name || "User Profile"}</h1>
          <p className="profile-role">
            {user?.role === "admin" ? "🛡️ Admin" : "👤 Customer"}
          </p>
          <p className="profile-meta">Member since {memberSince}</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setEditMode(!editMode)}
        >
          {editMode ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* Edit Form */}
      {editMode && (
        <form className="profile-edit-form modern-card" onSubmit={handleSaveProfile}>
          <h2>Edit Profile</h2>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleEditChange}
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email (Read-only)</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              disabled
              className="input-disabled"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setEditMode(false);
                setFormData({ name: user?.name || "", email: user?.email || "" });
                setError("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Profile Stats */}
      <div className="profile-stats">
        <div className="stat-card modern-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <p className="stat-label">Total Orders</p>
            <p className="stat-value">{userOrders.length}</p>
          </div>
        </div>
        <div className="stat-card modern-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <p className="stat-label">Member Status</p>
            <p className="stat-value">{user?.role === "admin" ? "Admin" : "Active"}</p>
          </div>
        </div>
        <div className="stat-card modern-card">
          <div className="stat-icon">❤️</div>
          <div className="stat-content">
            <p className="stat-label">Wishlists</p>
            <p className="stat-value">
              <a href="/wishlist" className="wishlist-link">View</a>
            </p>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="profile-section">
        <h2 className="section-title">Recent Orders</h2>
        {loading ? (
          <div className="skeleton-loaders">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton-card modern-card"></div>
            ))}
          </div>
        ) : userOrders.length === 0 ? (
          <div className="empty-state">
            <p className="empty-icon">📭</p>
            <p className="empty-text">No orders yet</p>
            <a href="/products" className="btn btn-primary">
              Start Shopping
            </a>
          </div>
        ) : (
          <div className="orders-list">
            {userOrders.slice(0, 5).map((order) => (
              <div key={order._id} className="order-item modern-card">
                <div className="order-header">
                  <span className="order-id">Order #{order._id.slice(-6).toUpperCase()}</span>
                  <span className={`status-badge status-${order.status?.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-date">
                  {new Date(order.createdAt).toLocaleDateString()}
                </div>
                <div className="order-amount">₹{order.totalAmount?.toFixed(2)}</div>
              </div>
            ))}
            <a href="/orders" className="view-all-link">
              View All Orders →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
