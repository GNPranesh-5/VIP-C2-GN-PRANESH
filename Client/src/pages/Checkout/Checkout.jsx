import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import "./Checkout.css";

const PAYMENT_METHODS = [
    { id: "cod", label: "Cash on Delivery", icon: "💵" },
    { id: "upi", label: "UPI", icon: "📲" },
    { id: "card", label: "Credit / Debit Card", icon: "💳" },
];

function Checkout() {
    const navigate = useNavigate();
    const { cartItems, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const currentUser = user?.user;

    const [formData, setFormData] = useState({
        name: currentUser?.name || "",
        email: currentUser?.email || "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [placing, setPlacing] = useState(false);

    const totalPrice = cartItems.reduce((t, item) => t + item.price * (item.qty || 1), 0);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (cartItems.length === 0) return alert("Your cart is empty!");
        setPlacing(true);
        try {
            const shippingAddress = `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`;
            const orderData = {
                user: currentUser?.id,
                products: cartItems.map((item) => ({ product: item._id, quantity: item.qty || 1 })),
                totalAmount: totalPrice,
                shippingAddress,
            };
            await axios.post("http://localhost:8000/api/orders", orderData, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
            clearCart();
            alert("🎉 Order Placed Successfully!");
            navigate("/orders");
        } catch (error) {
            alert("Failed to place order. Please try again.");
        } finally {
            setPlacing(false);
        }
    };

    const fields = [
        { name: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
        { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
        { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 9876543210" },
        { name: "address", label: "Address", type: "text", placeholder: "Street, Area" },
        { name: "city", label: "City", type: "text", placeholder: "Mumbai" },
        { name: "state", label: "State", type: "text", placeholder: "Maharashtra" },
        { name: "pincode", label: "Pincode", type: "text", placeholder: "400001" },
    ];

    return (
        <div className="page-container" style={{ paddingTop: "40px", paddingBottom: "60px" }}>
            <h1 className="checkout-title">Checkout</h1>

            <div className="checkout-layout">
                <form onSubmit={handleSubmit} className="checkout-form">
                    {/* Shipping */}
                    <div className="checkout-card modern-card" style={{ padding: "30px" }}>
                        <h3 className="checkout-section-title">Shipping Information</h3>
                        <div className="form-grid">
                            {fields.map((f) => (
                                <div key={f.name} className={f.name === "address" ? "full-width" : ""}>
                                    <label className="form-label">{f.label}</label>
                                    <input
                                        type={f.type}
                                        name={f.name}
                                        placeholder={f.placeholder}
                                        value={formData[f.name]}
                                        onChange={handleChange}
                                        required
                                        className="auth-input"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Payment */}
                    <div className="checkout-card modern-card" style={{ padding: "30px" }}>
                        <h3 className="checkout-section-title">Payment Method</h3>
                        <div className="payment-methods">
                            {PAYMENT_METHODS.map((pm) => (
                                <label
                                    key={pm.id}
                                    className={`payment-option ${paymentMethod === pm.id ? "selected" : ""}`}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value={pm.id}
                                        checked={paymentMethod === pm.id}
                                        onChange={() => setPaymentMethod(pm.id)}
                                        style={{ display: "none" }}
                                    />
                                    <span className="payment-icon">{pm.icon}</span>
                                    <span>{pm.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={placing} style={{ width: "100%", padding: "16px", fontSize: "1.1rem" }}>
                        {placing ? "Placing Order..." : `Place Order · ₹${totalPrice.toLocaleString("en-IN")}`}
                    </button>
                </form>

                {/* Order Summary */}
                <div className="order-summary glass-panel">
                    <h3 className="summary-title">Order Summary</h3>
                    {cartItems.map((item) => (
                        <div key={item._id} className="order-item">
                            <img src={item.image} alt={item.title} className="order-item-img" />
                            <div className="order-item-info">
                                <p className="order-item-title">{item.title}</p>
                                <p className="order-item-qty">Qty: {item.qty || 1}</p>
                            </div>
                            <span className="order-item-price">₹{(item.price * (item.qty || 1)).toLocaleString("en-IN")}</span>
                        </div>
                    ))}
                    <div className="summary-divider"></div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>₹{totalPrice.toLocaleString("en-IN")}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;