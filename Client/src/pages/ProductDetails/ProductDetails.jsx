import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import "./ProductDetails.css";

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
    const [submitting, setSubmitting] = useState(false);
    const [added, setAdded] = useState(false);
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);

    const currentUser = user?.user;

    const fetchProduct = async () => {
        try {
            const { data } = await axios.get(`http://localhost:8000/api/products/${id}`);
            setProduct(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!currentUser) return alert("Please login to leave a review.");
        setSubmitting(true);
        try {
            await axios.post(
                `http://localhost:8000/api/products/${id}/reviews`,
                reviewForm,
                { headers: { Authorization: `Bearer ${user.token}` } }
            );
            setReviewForm({ rating: 5, comment: "" });
            fetchProduct();
        } catch (err) {
            alert(err.response?.data?.message || "Could not submit review");
        } finally {
            setSubmitting(false);
        }
    };

    const renderStars = (rating) => {
        return "★".repeat(Math.round(rating || 0)) + "☆".repeat(5 - Math.round(rating || 0));
    };

    if (loading) return (
        <div className="details-loading">
            <div className="skeleton-img"></div>
            <div className="skeleton-content">
                <div className="skeleton-line wide"></div>
                <div className="skeleton-line medium"></div>
                <div className="skeleton-line short"></div>
            </div>
        </div>
    );

    if (!product) return <div style={{ textAlign: "center", padding: "80px" }}>Product not found.</div>;

    return (
        <div className="page-container" style={{ paddingTop: "40px", paddingBottom: "60px" }}>
            {/* Breadcrumb */}
            <nav className="breadcrumb">
                <Link to="/">Home</Link> / <Link to="/products">Products</Link> / <span>{product.title}</span>
            </nav>

            {/* Product Main */}
            <div className="product-details-grid">
                <div className="product-image-section">
                    <img src={product.image} alt={product.title} className="product-main-img" />
                    <div className="product-badges">
                        <span className="badge badge-cat">{product.category}</span>
                        {product.stock > 0 ? (
                            <span className="badge badge-instock">✓ In Stock ({product.stock})</span>
                        ) : (
                            <span className="badge badge-outofstock">✗ Out of Stock</span>
                        )}
                    </div>
                </div>

                <div className="product-info-section">
                    <h1 className="product-detail-title">{product.title}</h1>

                    <div className="product-rating-row">
                        <span className="stars-lg">{renderStars(product.rating)}</span>
                        <span className="rating-text">{product.rating?.toFixed(1) || "0.0"} ({product.numReviews || 0} reviews)</span>
                    </div>

                    <div className="product-detail-price">₹{product.price?.toLocaleString("en-IN")}</div>

                    <p className="product-detail-desc">{product.description}</p>

                    <div className="product-actions">
                        <button
                            onClick={handleAddToCart}
                            className="btn btn-primary"
                            disabled={product.stock === 0}
                            style={{ padding: "14px 28px", fontSize: "1rem", flex: 1 }}
                        >
                            {added ? "✓ Added to Cart!" : "🛒 Add to Cart"}
                        </button>
                        <Link to="/cart" className="btn btn-secondary" style={{ padding: "14px 28px", fontSize: "1rem" }}>
                            Buy Now
                        </Link>
                    </div>

                    <div className="product-meta">
                        <div className="meta-item">
                            <span className="meta-label">Category</span>
                            <span className="meta-value">{product.category}</span>
                        </div>
                        <div className="meta-item">
                            <span className="meta-label">Stock</span>
                            <span className="meta-value">{product.stock} units</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="reviews-section">
                <h2 className="reviews-title">Customer Reviews</h2>

                {product.reviews && product.reviews.length > 0 ? (
                    <div className="reviews-list">
                        {product.reviews.map((review) => (
                            <div key={review._id} className="review-card modern-card">
                                <div className="review-header">
                                    <div className="reviewer-avatar">{review.name[0]}</div>
                                    <div>
                                        <strong>{review.name}</strong>
                                        <div className="review-stars">{renderStars(review.rating)}</div>
                                    </div>
                                </div>
                                <p className="review-comment">{review.comment}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p style={{ color: "#6b7280", marginBottom: "30px" }}>No reviews yet. Be the first to review!</p>
                )}

                {/* Write Review */}
                {currentUser && (
                    <div className="write-review glass-panel">
                        <h3>Write a Review</h3>
                        <form onSubmit={handleReviewSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "20px" }}>
                            <div>
                                <label style={{ fontWeight: "500", marginBottom: "6px", display: "block" }}>Rating</label>
                                <select
                                    value={reviewForm.rating}
                                    onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                                    className="auth-input"
                                    style={{ width: "fit-content" }}
                                >
                                    {[5, 4, 3, 2, 1].map((n) => (
                                        <option key={n} value={n}>{n} Star{n > 1 ? "s" : ""}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label style={{ fontWeight: "500", marginBottom: "6px", display: "block" }}>Comment</label>
                                <textarea
                                    rows={4}
                                    value={reviewForm.comment}
                                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                                    placeholder="Share your experience..."
                                    className="auth-input"
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={submitting} style={{ alignSelf: "flex-start", padding: "12px 24px" }}>
                                {submitting ? "Submitting..." : "Submit Review"}
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProductDetails;