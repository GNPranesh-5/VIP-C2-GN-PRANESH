import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import "./Orders.css";

const STATUS_COLORS = {
    Pending: { bg: "#fef3c7", color: "#d97706" },
    Processing: { bg: "#dbeafe", color: "#2563eb" },
    Shipped: { bg: "#e0e7ff", color: "#4f46e5" },
    Delivered: { bg: "#d1fae5", color: "#059669" },
    Cancelled: { bg: "#fee2e2", color: "#dc2626" },
};

function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const loadOrders = async () => {
            try {
                const { data } = await axios.get("http://localhost:8000/api/orders", {
                    headers: { Authorization: `Bearer ${user?.token}` },
                });
                // Filter to just this user's orders
                const myOrders = data.filter((o) => o.user?._id === user?.user?.id);
                setOrders(myOrders);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        loadOrders();
    }, [user]);

    if (loading) return (
        <div className="page-container" style={{ paddingTop: "40px" }}>
            <h1 className="orders-title">My Orders</h1>
            {[...Array(3)].map((_, i) => (
                <div key={i} className="skeleton-card" style={{ marginBottom: "20px", padding: "24px" }}>
                    <div className="skeleton-line wide" style={{ marginBottom: "12px" }}></div>
                    <div className="skeleton-line medium"></div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="page-container" style={{ paddingTop: "40px", paddingBottom: "60px" }}>
            <h1 className="orders-title">My Orders</h1>

            {orders.length === 0 ? (
                <div className="empty-state" style={{ paddingTop: "60px" }}>
                    <span style={{ fontSize: "5rem" }}>📦</span>
                    <h3>No orders yet</h3>
                    <p>Once you place an order, it will appear here.</p>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map((order) => {
                        const statusStyle = STATUS_COLORS[order.status] || {};
                        return (
                            <div key={order._id} className="order-card modern-card">
                                <div className="order-card-header">
                                    <div>
                                        <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                                        <span className="order-date">
                                            {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                                        </span>
                                    </div>
                                    <span
                                        className="status-badge"
                                        style={{ background: statusStyle.bg, color: statusStyle.color }}
                                    >
                                        {order.status}
                                    </span>
                                </div>

                                <div className="order-products">
                                    {order.products?.map((item) => (
                                        <div key={item._id} className="order-product-row">
                                            {item.product?.image && (
                                                <img src={item.product.image} alt={item.product.title} className="order-product-img" />
                                            )}
                                            <div>
                                                <p className="order-product-title">{item.product?.title || "Product"}</p>
                                                <p className="order-product-qty">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-card-footer">
                                    <div className="order-address">
                                        <span className="meta-label">Shipping Address</span>
                                        <span>{order.shippingAddress}</span>
                                    </div>
                                    <div className="order-total">
                                        <span className="meta-label">Total</span>
                                        <span className="order-total-amount">₹{order.totalAmount?.toLocaleString("en-IN")}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default Orders;