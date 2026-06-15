import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content page-container">
                <span className="hero-badge">NEW ARRIVALS 2026</span>
                <h1 className="hero-title">Experience the Future of Electronics</h1>
                <p className="hero-subtitle">
                    Discover our premium selection of smartphones, laptops, and smart home devices. Engineered for performance, designed for you.
                </p>
                <div className="hero-buttons">
                    <Link to="/products" className="btn btn-primary" style={{ padding: '15px 30px', fontSize: '1.1rem' }}>
                        Shop Now
                    </Link>
                    <Link to="/products?category=Featured" className="btn btn-glass" style={{ padding: '15px 30px', fontSize: '1.1rem' }}>
                        Explore Trending
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Hero;