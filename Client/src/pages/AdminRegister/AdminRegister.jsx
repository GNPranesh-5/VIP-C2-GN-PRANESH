import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerAdmin } from "../../services/authService";
import "./AdminRegister.css";

function AdminRegister() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        adminKey: "",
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

        if (formData.password !== formData.confirmPassword) {
            return setError("Passwords do not match");
        }

        if (formData.password.length < 6) {
            return setError("Password must be at least 6 characters");
        }

        if (!formData.adminKey) {
            return setError("Admin Secret Key is required");
        }

        try {
            await registerAdmin({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                adminKey: formData.adminKey,
            });

            setSuccess("Admin Registration Successful!");
            setTimeout(() => {
                navigate("/admin-login");
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || "Registration Failed");
        }
    };

    return (
        <div className="admin-auth-container">
            <div className="admin-auth-card glass-panel">
                <div className="admin-auth-header">
                    <span className="admin-badge">SYSTEM PORTAL</span>
                    <h1>Admin Registration</h1>
                    <p>Create a secure administrator account.</p>
                </div>

                {error && <div className="admin-auth-alert error">{error}</div>}
                {success && <div className="admin-auth-alert success">{success}</div>}

                <form onSubmit={handleSubmit} className="admin-auth-form">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="auth-input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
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

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="••••••••"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            className="auth-input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Admin Secret Key</label>
                        <input
                            type="password"
                            name="adminKey"
                            placeholder="Enter System Secret Key"
                            value={formData.adminKey}
                            onChange={handleChange}
                            required
                            className="auth-input security-input"
                        />
                    </div>

                    <button type="submit" className="btn btn-secondary register-btn">
                        Register Admin
                    </button>
                </form>

                <p className="auth-footer-text">
                    Already have an Admin Account? <Link to="/admin-login">Login here</Link>
                </p>
            </div>
        </div>
    );
}

export default AdminRegister;
