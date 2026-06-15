import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import "./AdminDashboard.css";

function AdminDashboard() {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const headers = { Authorization: `Bearer ${user?.token}` };
                const [statsRes, ordersRes] = await Promise.all([
                    axios.get("http://localhost:8000/api/admin/stats", { headers }),
                    axios.get("http://localhost:8000/api/orders", { headers }),
                ]);
                setStats(statsRes.data);
                setOrders(ordersRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    // Build chart data from orders (last 6 months)
    const chartData = (() => {
        const months = {};
        orders.forEach((order) => {
            const month = new Date(order.createdAt).toLocaleString("default", { month: "short" });
            if (!months[month]) months[month] = { month, revenue: 0, orders: 0 };
            months[month].revenue += order.totalAmount;
            months[month].orders += 1;
        });
        return Object.values(months).slice(-6);
    })();

    const metricCards = stats ? [
        { label: "Total Revenue", value: `₹${stats.totalRevenue?.toLocaleString("en-IN")}`, icon: "💰", color: "#0B1E3A", trend: "up" },
        { label: "Total Orders", value: stats.totalOrders, icon: "📦", color: "#1E88E5", trend: "up" },
        { label: "Total Users", value: stats.totalUsers, icon: "👥", color: "#22C55E", trend: "up" },
        { label: "Total Products", value: stats.totalProducts, icon: "🏷️", color: "#8b5cf6", trend: "stable" },
        { label: "Pending Orders", value: stats.pendingOrders, icon: "⏳", color: "#f59e0b", trend: "down" },
        { label: "Delivered Orders", value: stats.deliveredOrders, icon: "✅", color: "#22C55E", trend: "up" },
    ] : [];

    return (
        <div className="admin-layout">
            {/* Admin Sidebar */}
            <aside className="admin-sidebar">
                <div className="admin-logo">
                    <span style={{ color: "var(--accent)" }}>SHOP</span>EZ Admin
                </div>
                <nav className="admin-nav">
                    <Link to="/admin" className="admin-nav-link active">📊 Dashboard</Link>
                    <Link to="/admin/products" className="admin-nav-link">🏷️ Products</Link>
                    <Link to="/admin/orders" className="admin-nav-link">📦 Orders</Link>
                    <Link to="/admin/users" className="admin-nav-link">👥 Users</Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                <div className="admin-header">
                    <h1>Dashboard Overview</h1>
                    <p>Welcome back, Admin. Here's what's happening today.</p>
                </div>

                {loading ? (
                    <div className="loading-grid">
                        {[...Array(6)].map((_, i) => <div key={i} className="metric-skeleton"></div>)}
                    </div>
                ) : (
                    <>
                        {/* Metric Cards */}
                        <div className="metrics-grid">
                            {metricCards.map((card) => (
                                <div key={card.label} className="metric-card modern-card">
                                    <div className="metric-icon" style={{ background: card.color + "22", color: card.color }}>
                                        {card.icon}
                                    </div>
                                    <div className="metric-info">
                                        <span className="metric-label">{card.label}</span>
                                        <span className="metric-value">{card.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Charts */}
                        {chartData.length > 0 && (
                            <div className="charts-grid">
                                <div className="chart-card modern-card">
                                    <h3>Revenue Over Time</h3>
                                    <ResponsiveContainer width="100%" height={280}>
                                        <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                                            <YAxis tick={{ fontSize: 12 }} />
                                            <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
                                            <Line type="monotone" dataKey="revenue" stroke="#1E88E5" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>

                                <div className="chart-card modern-card">
                                    <h3>Orders Per Month</h3>
                                    <ResponsiveContainer width="100%" height={280}>
                                        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                                            <YAxis tick={{ fontSize: 12 }} />
                                            <Tooltip />
                                            <Bar dataKey="orders" fill="#0B1E3A" radius={[6, 6, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        )}

                        {/* Quick Links */}
                        <div className="quick-links-grid">
                            <Link to="/admin/products" className="quick-link-card modern-card">
                                <span className="quick-icon">🏷️</span>
                                <div>
                                    <h4>Manage Products</h4>
                                    <p>Add, edit, or delete products</p>
                                </div>
                                <span className="quick-arrow">→</span>
                            </Link>
                            <Link to="/admin/orders" className="quick-link-card modern-card">
                                <span className="quick-icon">📦</span>
                                <div>
                                    <h4>Manage Orders</h4>
                                    <p>View and update order statuses</p>
                                </div>
                                <span className="quick-arrow">→</span>
                            </Link>
                            <Link to="/admin/users" className="quick-link-card modern-card">
                                <span className="quick-icon">👥</span>
                                <div>
                                    <h4>Manage Users</h4>
                                    <p>Promote or remove users</p>
                                </div>
                                <span className="quick-arrow">→</span>
                            </Link>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}

export default AdminDashboard;