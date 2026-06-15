import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ id, title, price, image, rating, numReviews }) {
    return (
        <div className="product-card modern-card">
            <Link to={`/products/${id}`}>
                <div className="img-container">
                    <img src={image} alt={title} />
                </div>
            </Link>

            <div className="card-content">
                <Link to={`/products/${id}`}>
                    <h3 className="product-title">{title}</h3>
                </Link>

                <div className="rating-container">
                    <span className="stars">
                        {'★'.repeat(Math.round(rating || 0))}
                        {'☆'.repeat(5 - Math.round(rating || 0))}
                    </span>
                    <span className="reviews-count">({numReviews || 0})</span>
                </div>

                <div className="price-row">
                    <p className="product-price">₹{price.toLocaleString("en-IN")}</p>
                    <Link to={`/products/${id}`} className="btn btn-primary btn-sm">
                        Details
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;