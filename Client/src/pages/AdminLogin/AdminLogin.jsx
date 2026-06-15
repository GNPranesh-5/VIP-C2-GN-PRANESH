import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginAdmin } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";
import "./AdminLogin.css";

function AdminLogin() {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const data = await loginAdmin(formData);
            login(data);
            setSuccess("Login Successful! Accessing Dashboard...");
            setTimeout(() => {
                navigate("/admin");
            }, 1500);
        } catch (err) {
            setError(err.response?.data?.message || "Login Failed");
        }
    };

    return (
        <div className="admin-auth-container">
            <div className="admin-auth-card glass-panel">
                <div className="admin-auth-header">
                    <span className="admin-badge">CONTROL CONTROL</span>
                    <h1>Admin Login</h1>
                    <p>Enter your administrator credentials to continue.</p>
                </div>

                {error && <div className="admin-auth-alert error">{error}</div>}
                {success && <div className="admin-auth-alert success">{success}</div>}

                <form onSubmit={handleSubmit} className="admin-auth-form">
                    <div className="form-group">
                        <label>Admin Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="admin@shopez.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="auth-input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="auth-input"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary login-btn">
                        Sign In to Console
                    </button>
                </form>

                <p className="auth-footer-text">
                    Need an Admin Account? <Link to="/admin-register">Register here</Link>
                </p>
            </div>
        </div>
    );
}

export default AdminLogin;
