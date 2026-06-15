import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import "./Cart.css";

function Cart() {
    const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
    const navigate = useNavigate();

    const totalPrice = cartItems.reduce((total, item) => total + item.price * (item.qty || 1), 0);
    const itemCount = cartItems.reduce((count, item) => count + (item.qty || 1), 0);

    return (
        <div className="page-container" style={{ paddingTop: "40px", paddingBottom: "60px" }}>
            <h1 className="cart-title">Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className="empty-state" style={{ paddingTop: "80px" }}>
                    <span style={{ fontSize: "5rem" }}>🛒</span>
                    <h3>Your cart is empty</h3>
                    <p>Looks like you haven&apos;t added anything yet.</p>
                    <Link to="/products" className="btn btn-primary" style={{ marginTop: "20px", padding: "12px 28px" }}>
                        Shop Now
                    </Link>
                </div>
            ) : (
                <div className="cart-layout">
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div key={item._id} className="cart-item modern-card">
                                <img src={item.image} alt={item.title} className="cart-item-img" />
                                <div className="cart-item-info">
                                    <h3 className="cart-item-title">{item.title}</h3>
                                    <span className="cart-item-category">{item.category}</span>
                                    <div className="cart-item-price">₹{item.price.toLocaleString("en-IN")}</div>
                                </div>
                                <div className="cart-item-actions">
                                    <button
                                        className="btn btn-danger"
                                        style={{ padding: "8px 14px", fontSize: "0.85rem" }}
                                        onClick={() => removeFromCart(item._id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary glass-panel">
                        <h3 className="summary-title">Order Summary</h3>
                        <div className="summary-row">
                            <span>Items ({itemCount})</span>
                            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span className="free-shipping">FREE</span>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
                        </div>
                        <button
                            className="btn btn-primary"
                            style={{ width: "100%", padding: "14px", fontSize: "1rem", marginTop: "20px" }}
                            onClick={() => navigate("/checkout")}
                        >
                            Proceed to Checkout →
                        </button>
                        <button
                            className="btn"
                            style={{ width: "100%", padding: "10px", fontSize: "0.9rem", marginTop: "10px", background: "transparent", border: "1px solid #e5e7eb", color: "#6b7280" }}
                            onClick={clearCart}
                        >
                            Clear Cart
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Cart;