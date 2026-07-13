import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import RatingStars from "./RatingStars";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const inStock = product.stock > 0;
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return (
    <div className="product-card glass-panel animate-fade-up">
      <Link to={`/product/${product.id}`} className="product-card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {discount && <span className="badge badge-accent product-card-discount">-{discount}%</span>}
        <span className={`badge ${inStock ? "badge-success" : "badge-danger"} product-card-stock`}>
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
      </Link>

      <div className="product-card-body">
        <span className="eyebrow">{product.category?.replace("-", " ")}</span>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-card-name">{product.name}</h3>
        </Link>
        <p className="product-card-desc">{product.description}</p>

        <RatingStars rating={product.rating} reviews={product.reviews} />

        <div className="product-card-footer">
          <div className="product-card-price">
            <span className="price">Rs {product.price.toLocaleString()}</span>
            {product.oldPrice && (
              <span className="price-old">Rs {product.oldPrice.toLocaleString()}</span>
            )}
          </div>
        </div>

        <div className="product-card-actions">
          <button
            className="btn btn-primary btn-sm btn-block"
            disabled={!inStock}
            onClick={() => addToCart(product, 1)}
          >
            {inStock ? "Add to Cart" : "Unavailable"}
          </button>
          <Link to={`/product/${product.id}`} className="btn btn-secondary btn-sm btn-block">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
