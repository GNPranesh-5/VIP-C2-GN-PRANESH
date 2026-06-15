import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./Products.css";

const CATEGORIES = ["All", "Mobiles", "Audio", "Laptops", "Accessories", "Gaming"];
const SORTS = [
    { label: "Default", value: "default" },
    { label: "Price: Low to High", value: "price_asc" },
    { label: "Price: High to Low", value: "price_desc" },
    { label: "Newest First", value: "newest" },
];

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [maxPrice, setMaxPrice] = useState(200000);
    const [sort, setSort] = useState("default");
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const catParam = searchParams.get("category");
        if (catParam) setSelectedCategory(catParam);

        const fetchProducts = async () => {
            try {
                const { data } = await axios.get("http://localhost:8000/api/products");
                setProducts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [searchParams]);

    const filtered = products
        .filter((p) => {
            const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.description?.toLowerCase().includes(searchTerm.toLowerCase());
            const matchCat = selectedCategory === "All" || p.category === selectedCategory;
            const matchPrice = p.price <= maxPrice;
            return matchSearch && matchCat && matchPrice;
        })
        .sort((a, b) => {
            if (sort === "price_asc") return a.price - b.price;
            if (sort === "price_desc") return b.price - a.price;
            if (sort === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
            return 0;
        });

    const maxProductPrice = products.length ? Math.max(...products.map((p) => p.price)) : 200000;

    return (
        <div className="products-page">
            {/* Page Header */}
            <div className="products-header">
                <div className="page-container">
                    <h1>All Products</h1>
                    <p>Discover our full range of premium electronics and accessories.</p>
                </div>
            </div>

            <div className="page-container products-layout">
                {/* Sidebar */}
                <aside className="sidebar glass-panel">
                    <h3 className="sidebar-title">Filters</h3>

                    {/* Category */}
                    <div className="filter-group">
                        <h4 className="filter-label">Category</h4>
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Price Range */}
                    <div className="filter-group">
                        <h4 className="filter-label">Max Price</h4>
                        <p className="price-display">₹{maxPrice.toLocaleString("en-IN")}</p>
                        <input
                            type="range"
                            min={0}
                            max={maxProductPrice || 200000}
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(Number(e.target.value))}
                            className="price-range"
                        />
                    </div>

                    {/* Reset */}
                    <button
                        className="btn btn-secondary"
                        style={{ width: "100%", marginTop: "10px" }}
                        onClick={() => { setSelectedCategory("All"); setMaxPrice(200000); setSearchTerm(""); setSort("default"); }}
                    >
                        Reset Filters
                    </button>
                </aside>

                {/* Main Content */}
                <main className="products-main">
                    {/* Search & Sort bar */}
                    <div className="search-sort-bar">
                        <div className="search-wrapper">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>
                        <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort-select">
                            {SORTS.map((s) => (
                                <option key={s.value} value={s.value}>{s.label}</option>
                            ))}
                        </select>
                    </div>

                    <p className="result-count">{filtered.length} product{filtered.length !== 1 ? "s" : ""} found</p>

                    {loading ? (
                        <div className="products-grid">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="skeleton-card">
                                    <div className="skeleton-img"></div>
                                    <div className="skeleton-content">
                                        <div className="skeleton-line wide"></div>
                                        <div className="skeleton-line short"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="empty-state">
                            <span style={{ fontSize: "4rem" }}>📦</span>
                            <h3>No products found</h3>
                            <p>Try adjusting your search or filters.</p>
                        </div>
                    ) : (
                        <div className="products-grid">
                            {filtered.map((product) => (
                                <ProductCard
                                    key={product._id}
                                    id={product._id}
                                    title={product.title}
                                    price={product.price}
                                    image={product.image}
                                    rating={product.rating}
                                    numReviews={product.numReviews}
                                />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default Products;