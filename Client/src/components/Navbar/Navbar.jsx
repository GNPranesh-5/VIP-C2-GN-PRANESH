import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import "./Navbar.css";

function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const currentUser = user?.user; // Extracts the actual user object

    return (
        <nav className="navbar glass-panel" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
            <Link to="/" className="logo">
                <span style={{ color: 'var(--accent)' }}>SHOP</span>EZ
            </Link>

            <div className="nav-links">
                {(!currentUser || currentUser.role !== 'admin') && (
                    <>
                        <Link to="/">Home</Link>
                        <Link to="/products">Products</Link>
                    </>
                )}

                {currentUser?.role === 'admin' && (
                    <>
                        <Link to="/admin">Dashboard</Link>
                        <Link to="/admin/products">Products</Link>
                        <Link to="/admin/orders">Orders</Link>
                        <Link to="/admin/users">Users</Link>
                    </>
                )}

                {currentUser?.role === 'user' && (
                    <>
                        <Link to="/cart">Cart</Link>
                        <Link to="/orders">Orders</Link>
                        <Link to="/wishlist">Wishlist</Link>
                        <Link to="/profile">Profile</Link>
                    </>
                )}

                {!currentUser ? (
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Link to="/login" className="btn btn-secondary">Login</Link>
                        <Link to="/register" className="btn btn-primary">Register</Link>
                    </div>
                ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <span style={{ color: "var(--text)", fontWeight: "600" }}>
                            Hi, {currentUser.name}
                        </span>
                        <button onClick={handleLogout} className="btn btn-danger" style={{ padding: '8px 16px' }}>
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;