import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import RatingStars from "../components/RatingStars";
import { LineSkeleton } from "../components/LoadingSkeleton";
import { fetchProductById, fetchProducts } from "../services/productService";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [notFound, setNotFound] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    setProduct(null);
    setNotFound(false);
    fetchProductById(productId).then((p) => {
      if (!active) return;
      if (!p) {
        setNotFound(true);
        return;
      }
      setProduct(p);
      fetchProducts().then((all) => {
        if (!active) return;
        setRelated(all.filter((r) => r.category === p.category && r.id !== p.id).slice(0, 4));
      });
    });
    return () => { active = false; };
  }, [productId]);

  if (notFound) {
    return (
      <div className="container page text-center">
        <h2>Product not found</h2>
        <p>It may have been removed. Browse other products instead.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Home</Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container page">
        <div className="pd-grid">
          <div className="skeleton" style={{ height: 420 }} />
          <div>
            <LineSkeleton width="60%" height={28} />
            <div style={{ marginTop: 16 }}><LineSkeleton height={14} /></div>
            <div style={{ marginTop: 8 }}><LineSkeleton height={14} width="80%" /></div>
          </div>
        </div>
      </div>
    );
  }

  const inStock = product.stock > 0;

  return (
    <div className="container page">
      <div className="pd-grid">
        <div className="pd-image glass">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="pd-info">
          <span className="eyebrow">{product.category.replace("-", " ")}</span>
          <h1>{product.name}</h1>
          <RatingStars rating={product.rating} reviews={product.reviews} />

          <div className="pd-price">
            <span className="price" style={{ fontSize: "1.6rem" }}>Rs {product.price.toLocaleString()}</span>
            {product.oldPrice && (
              <span className="price-old">Rs {product.oldPrice.toLocaleString()}</span>
            )}
          </div>

          <span className={`badge ${inStock ? "badge-success" : "badge-danger"}`}>
            {inStock ? `In Stock (${product.stock} available)` : "Out of Stock"}
          </span>

          <p style={{ margin: "16px 0" }}>{product.description}</p>

          {product.specs?.length > 0 && (
            <ul className="pd-specs">
              {product.specs.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          )}

          <div className="pd-actions">
            <div className="qty-control">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))} aria-label="Increase quantity">+</button>
            </div>
            <button
              className="btn btn-primary"
              disabled={!inStock}
              onClick={() => addToCart(product, qty)}
            >
              Add to Cart
            </button>
            <button
              className="btn btn-secondary"
              disabled={!inStock}
              onClick={() => { addToCart(product, qty); navigate("/checkout"); }}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head"><h2>Related Products</h2></div>
          <div className="grid grid-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
