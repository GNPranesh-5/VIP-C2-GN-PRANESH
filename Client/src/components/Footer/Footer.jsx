import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <h2>SHOPEZ</h2>

            <p className="footer-tagline">
                Your trusted electronics destination.
            </p>

            <div className="footer-links">
                <span>Home</span>
                <span>Products</span>
                <span>Cart</span>
                <span>Contact</span>
            </div>

            <p className="copyright">
                © 2026 SHOPEZ. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;