import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

const STATUS_OPTIONS = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

const STATUS_COLORS = {
    Pending: { bg: "#fef3c7", color: "#d97706" },
    Processing: { bg: "#dbeafe", color: "#2563eb" },
    Shipped: { bg: "#e0e7ff", color: "#4f46e5" },
    Delivered: { bg: "#d1fae5", color: "#059669" },
    Cancelled: { bg: "#fee2e2", color: "#dc2626" },
};

function ManageOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user?.token) {
            fetchOrders();
        }
    }, [user]);

    const fetchOrders = async () => {
        try {
            const { data } = await axios.get("http://localhost:8000/api/orders", {
                headers: { Authorization: `Bearer ${user?.token}` },
            });
            setOrders(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await axios.put(
                `http://localhost:8000/api/orders/${orderId}/status`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${user?.token}` } }
            );
            setOrders((prev) =>
                prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
            );
        } catch (err) {
            alert("Failed to update status");
        }
    };

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-logo"><span style={{ color: "var(--accent)" }}>SHOP</span>EZ Admin</div>
                <nav className="admin-nav">
                    <Link to="/admin" className="admin-nav-link">📊 Dashboard</Link>
                    <Link to="/admin/products" className="admin-nav-link">🏷️ Products</Link>
                    <Link to="/admin/orders" className="admin-nav-link active">📦 Orders</Link>
                    <Link to="/admin/users" className="admin-nav-link">👥 Users</Link>
                </nav>
            </aside>

            <main className="admin-main">
                <div className="admin-header">
                    <h1>Manage Orders</h1>
                    <p>{orders.length} total orders</p>
                </div>

                {loading ? (
                    <p style={{ color: "#6b7280" }}>Loading orders...</p>
                ) : orders.length === 0 ? (
                    <p style={{ color: "#6b7280", textAlign: "center", padding: "60px" }}>No orders found.</p>
                ) : (
                    <div className="table-container">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Email</th>
                                    <th>Products</th>
                                    <th>Total</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Update</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => {
                                    const sc = STATUS_COLORS[order.status] || {};
                                    return (
                                        <tr key={order._id}>
                                            <td>
                                                <span style={{ fontWeight: 600, fontSize: "0.85rem" }}>
                                                    #{order._id.slice(-8).toUpperCase()}
                                                </span>
                                            </td>
                                            <td>{order.user?.name || "N/A"}</td>
                                            <td style={{ fontSize: "0.85rem", color: "#6b7280" }}>{order.user?.email || "N/A"}</td>
                                            <td style={{ fontSize: "0.85rem" }}>
                                                {order.products?.map((item) => (
                                                    <div key={item._id}>{item.product?.title || "Product"} × {item.quantity}</div>
                                                ))}
                                            </td>
                                            <td style={{ fontWeight: 700 }}>₹{order.totalAmount?.toLocaleString("en-IN")}</td>
                                            <td style={{ fontSize: "0.85rem", color: "#6b7280" }}>
                                                {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                            </td>
                                            <td>
                                                <span style={{
                                                    padding: "4px 12px",
                                                    borderRadius: "50px",
                                                    background: sc.bg,
                                                    color: sc.color,
                                                    fontSize: "0.8rem",
                                                    fontWeight: 600
                                                }}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td>
                                                <select
                                                    value={order.status}
                                                    onChange={(e) => updateStatus(order._id, e.target.value)}
                                                    className="status-select"
                                                >
                                                    {STATUS_OPTIONS.map((s) => (
                                                        <option key={s} value={s}>{s}</option>
                                                    ))}
                                                </select>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>
        </div>
    );
}

export default ManageOrders;