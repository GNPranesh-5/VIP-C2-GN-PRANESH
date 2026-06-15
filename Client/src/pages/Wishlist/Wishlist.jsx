import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Wishlist.css";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchWishlist();
  }, [user, navigate]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("http://localhost:8000/api/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWishlist(data.products || []);
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
      setWishlist([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWishlist = async (productId) => {
    try {
      setRemovingId(productId);
      await axios.delete(`http://localhost:8000/api/wishlist/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWishlist((prev) => prev.filter((p) => p._id !== productId));
    } catch (error) {
      console.error("Failed to remove from wishlist:", error);
      alert("Failed to remove product");
    } finally {
      setRemovingId(null);
    }
  };

  const handleAddToCart = (product) => {
    // TODO: Implement add to cart logic
    console.log("Add to cart:", product);
    alert("Added to cart! (Feature coming soon)");
  };

  const handleViewProduct = (productId) => {
    navigate(`/products/${productId}`);
  };

  if (loading) {
    return (
      <div className="page-container wishlist-page">
        <h1 className="wishlist-title">My Wishlist</h1>
        <div className="skeleton-loaders">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton-card modern-card"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container wishlist-page">
      <div className="wishlist-header">
        <h1 className="wishlist-title">My Wishlist</h1>
        <p className="wishlist-count">
          {wishlist.length} {wishlist.length === 1 ? "item" : "items"}
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-state modern-card">
          <p className="empty-icon">❤️</p>
          <p className="empty-title">Your wishlist is empty</p>
          <p className="empty-subtitle">
            Add products to your wishlist to save them for later
          </p>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div key={product._id} className="wishlist-item modern-card">
              <div
                className="product-image"
                onClick={() => handleViewProduct(product._id)}
              >
                <img
                  src={product.image || "/placeholder.png"}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = "/placeholder.png";
                  }}
                />
                <span className="wishlist-badge">❤️ Saved</span>
              </div>

              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>

                <div className="product-rating">
                  <span className="stars">
                    {"⭐".repeat(Math.floor(product.rating || 4))}
                  </span>
                  <span className="rating-count">
                    ({product.reviews?.length || 0} reviews)
                  </span>
                </div>

                <p className="product-description">{product.description?.substring(0, 100)}...</p>

                <div className="product-price">
                  <span className="current-price">
                    ₹{product.price?.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="original-price">
                        ₹{product.originalPrice?.toFixed(2)}
                      </span>
                      <span className="discount">
                        {Math.round(
                          ((product.originalPrice - product.price) /
                            product.originalPrice) *
                            100
                        )}
                        % off
                      </span>
                    </>
                  )}
                </div>

                <div className="product-stock">
                  <span
                    className={`stock-badge ${
                      product.stock > 0 ? "in-stock" : "out-of-stock"
                    }`}
                  >
                    {product.stock > 0 ? "✓ In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="product-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stock === 0}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="btn btn-secondary remove-btn"
                    onClick={() => handleRemoveFromWishlist(product._id)}
                    disabled={removingId === product._id}
                  >
                    {removingId === product._id ? "Removing..." : "Remove"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;