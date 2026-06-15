import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Hero from "../../components/Hero/Hero";
import ProductCard from "../../components/ProductCard/ProductCard";
import "../../styles/home.css";

const CATEGORIES = [
    { name: "Mobiles", icon: "📱" },
    { name: "Audio", icon: "🎧" },
    { name: "Laptops", icon: "💻" },
    { name: "Accessories", icon: "🖱️" },
    { name: "Gaming", icon: "🎮" },
];

const WHY_US = [
    { icon: "🚚", title: "Fast Delivery", desc: "Get your orders delivered within 2-3 business days across India." },
    { icon: "🔒", title: "Secure Payment", desc: "Your transactions are protected by bank-grade encryption." },
    { icon: "✅", title: "Genuine Products", desc: "100% authentic products sourced directly from manufacturers." },
    { icon: "💬", title: "24/7 Support", desc: "Our support team is available around the clock to help you." },
];

function Home() {
    const [products, setProducts] = useState([]);
    const [email, setEmail] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get("http://localhost:8000/api/products");
                setProducts(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchProducts();
    }, []);

    const featured = products.slice(0, 8);
    const trending = products.slice(0, 4);

    return (
        <>
            <Hero />

            {/* Categories */}
            <section className="section-pad" style={{ background: "white" }}>
                <div className="page-container">
                    <div className="section-header">
                        <span className="section-tag">BROWSE BY TYPE</span>
                        <h2>Shop by Category</h2>
                    </div>
                    <div className="categories-grid">
                        {CATEGORIES.map((cat) => (
                            <Link
                                key={cat.name}
                                to={`/products?category=${cat.name}`}
                                className="cat-card modern-card"
                            >
                                <span className="cat-icon">{cat.icon}</span>
                                <span className="cat-name">{cat.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="section-pad" style={{ background: "var(--background)" }}>
                <div className="page-container">
                    <div className="section-header">
                        <span className="section-tag">TOP ELECTRONICS</span>
                        <h2>Featured Products</h2>
                        <p>Explore premium gadgets, laptops, smartphones, and accessories.</p>
                    </div>
                    <div className="products-grid">
                        {featured.map((product) => (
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
                    <div style={{ textAlign: "center", marginTop: "40px" }}>
                        <Link to="/products" className="btn btn-primary" style={{ padding: "14px 36px", fontSize: "1rem" }}>
                            View All Products →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Trending */}
            <section className="section-pad" style={{ background: "white" }}>
                <div className="page-container">
                    <div className="section-header">
                        <span className="section-tag">HOT RIGHT NOW</span>
                        <h2>Trending Products</h2>
                    </div>
                    <div className="products-grid">
                        {trending.map((product) => (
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
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-pad" style={{ background: "var(--primary)", color: "white" }}>
                <div className="page-container">
                    <div className="section-header" style={{ color: "white" }}>
                        <span className="section-tag" style={{ color: "var(--accent)", borderColor: "var(--accent)", background: "rgba(0,194,255,0.1)" }}>OUR PROMISE</span>
                        <h2>Why Choose SHOPEZ?</h2>
                        <p style={{ color: "rgba(255,255,255,0.7)" }}>We're committed to delivering the best shopping experience.</p>
                    </div>
                    <div className="why-grid">
                        {WHY_US.map((item) => (
                            <div key={item.title} className="why-card">
                                <div className="why-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="section-pad" style={{ background: "var(--background)" }}>
                <div className="page-container">
                    <div className="newsletter-box glass-panel">
                        <h2>Stay in the Loop</h2>
                        <p>Subscribe to our newsletter for the latest deals, new arrivals, and exclusive offers.</p>
                        <div className="newsletter-form">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="newsletter-input"
                            />
                            <button
                                className="btn btn-primary"
                                onClick={() => { alert("Subscribed! 🎉"); setEmail(""); }}
                                style={{ padding: "12px 28px", whiteSpace: "nowrap" }}
                            >
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;