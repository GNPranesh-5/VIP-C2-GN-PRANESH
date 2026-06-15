import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import "./ManageProducts.css";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    image: "",
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { user } = useContext(AuthContext);
  const token = user?.token;

  useEffect(() => {
    if (token) {
      fetchProducts();
    }
  }, [token]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("http://localhost:8000/api/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(data);
    } catch (err) {
      setError("Failed to fetch products");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setError("Please select a valid image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size must be less than 5MB");
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData((prev) => ({ ...prev, image: reader.result }));
        setError("");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setFormData((prev) => ({ ...prev, image: url }));
    if (url) {
      setImagePreview(url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!formData.title || !formData.price || !formData.category || !formData.stock) {
      setError("Please fill in all required fields");
      return;
    }

    if (parseFloat(formData.price) <= 0) {
      setError("Price must be greater than 0");
      return;
    }

    if (parseInt(formData.stock) < 0) {
      setError("Stock cannot be negative");
      return;
    }

    try {
      setSubmitting(true);

      if (editingId) {
        // Update product
        const { data } = await axios.put(
          `http://localhost:8000/api/products/${editingId}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setProducts((prev) =>
          prev.map((p) => (p._id === editingId ? data : p))
        );
        setSuccess("Product updated successfully!");
      } else {
        // Create product
        const { data } = await axios.post(
          "http://localhost:8000/api/products",
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setProducts((prev) => [...prev, data]);
        setSuccess("Product created successfully!");
      }

      // Reset form
      setFormData({
        title: "",
        price: "",
        category: "",
        stock: "",
        description: "",
        image: "",
      });
      setImagePreview(null);
      setEditingId(null);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save product");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (product) => {
    setFormData({
      title: product.title,
      price: product.price,
      category: product.category,
      stock: product.stock,
      description: product.description,
      image: product.image,
    });
    setImagePreview(product.image);
    setEditingId(product._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (productId, productName) => {
    if (!window.confirm(`Delete ${productName}?`)) return;

    try {
      setError("");
      await axios.delete(`http://localhost:8000/api/products/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts((prev) => prev.filter((p) => p._id !== productId));
      setSuccess(`${productName} deleted successfully!`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete product");
      console.error(err);
    }
  };

  const handleCancel = () => {
    setFormData({
      title: "",
      price: "",
      category: "",
      stock: "",
      description: "",
      image: "",
    });
    setImagePreview(null);
    setEditingId(null);
    setError("");
  };

  return (
    <div className="page-container manage-products-page">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">
          {editingId ? "Edit Product" : "Add New Product"}
        </h1>
        <p className="page-subtitle">Total Products: {products.length}</p>
      </div>

      {/* Alerts */}
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {/* Product Form */}
      <form className="product-form modern-card" onSubmit={handleSubmit}>
        <h2>Product Details</h2>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Product Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter product title"
              maxLength="100"
            />
            <span className="char-count">{formData.title.length}/100</span>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <input
              type="text"
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              placeholder="e.g., Electronics, Clothing"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Price (₹) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="0.00"
              step="0.01"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock Quantity *</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleInputChange}
              placeholder="0"
              min="0"
              step="1"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter product description (up to 500 characters)"
            maxLength="500"
          />
          <span className="char-count">{formData.description.length}/500</span>
        </div>

        {/* Image Upload */}
        <div className="form-section">
          <h3>Product Image</h3>
          <div className="image-upload-area">
            <div className="upload-options">
              <div className="option option-upload">
                <label htmlFor="image-file" className="upload-label">
                  📁 Upload Image
                  <input
                    type="file"
                    id="image-file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="file-input"
                  />
                </label>
              </div>
              <span className="divider">or</span>
              <div className="option option-url">
                <label htmlFor="image-url">🔗 Image URL</label>
                <input
                  type="text"
                  id="image-url"
                  name="image"
                  value={formData.image}
                  onChange={handleImageUrlChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>

            {/* Image Preview */}
            {imagePreview && (
              <div className="image-preview-wrapper">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="image-preview"
                  onError={(e) => {
                    e.target.src = "/placeholder.png";
                  }}
                />
                <button
                  type="button"
                  className="btn-remove-image"
                  onClick={() => {
                    setImagePreview(null);
                    setFormData((prev) => ({ ...prev, image: "" }));
                  }}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Saving..." : editingId ? "Update Product" : "Add Product"}
          </button>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {/* Products List */}
      <div className="products-section">
        <h2 className="section-title">Products Inventory</h2>

        {loading ? (
          <div className="skeleton-loaders">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton-card modern-card"></div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state modern-card">
            <p className="empty-icon">📦</p>
            <p className="empty-text">No products yet</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product._id} className="product-card modern-card">
                <div className="product-image-wrapper">
                  <img
                    src={product.image || "/placeholder.png"}
                    alt={product.title}
                    className="product-image"
                    onError={(e) => {
                      e.target.src = "/placeholder.png";
                    }}
                  />
                  <span className="stock-badge">{product.stock} in stock</span>
                </div>

                <div className="card-content">
                  <h3 className="product-title">{product.title}</h3>

                  <div className="product-meta">
                    <span className="category-badge">{product.category}</span>
                  </div>

                  <p className="product-description">
                    {product.description?.substring(0, 80)}...
                  </p>

                  <div className="product-price">
                    <span className="price">₹{product.price.toFixed(2)}</span>
                    {product.rating && (
                      <span className="rating">
                        ⭐ {product.rating.toFixed(1)}
                      </span>
                    )}
                  </div>

                  <div className="card-actions">
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(product._id, product.title)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageProducts;