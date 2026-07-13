import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/LoadingSkeleton";
import { categories, heroBanner, reviews } from "../data/products";
import { fetchProducts } from "../services/productService";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState(null);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const featured = products?.filter((p) => p.featured).slice(0, 4) || [];
  const latest = products?.filter((p) => p.latest).slice(0, 4) || products?.slice(0, 4) || [];
  const bestSellers = products?.filter((p) => p.bestSeller).slice(0, 4) || [];

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy animate-fade-up">
            <span className="eyebrow">Dehwar Shopping Center</span>
            <h1>{heroBanner.headline}</h1>
            <p className="hero-sub">{heroBanner.subtext}</p>
            <div className="flex gap-12">
              <Link to="/category/mobile-accessories" className="btn btn-primary">
                {heroBanner.ctaLabel}
              </Link>
              <a href="#categories" className="btn btn-secondary">
                Browse Categories
              </a>
            </div>
          </div>
          <div className="hero-visual glass animate-scale">
            <img src={heroBanner.image} alt="Featured products at Dehwar Shopping Center" />
          </div>
        </div>
      </section>

      <div className="container">
        {/* Categories */}
        <section className="section" id="categories">
          <div className="section-head">
            <h2>Shop by Category</h2>
          </div>
          <div className="grid grid-4">
            {categories.map((c) => (
              <Link to={`/category/${c.id}`} key={c.id} className="category-card glass-panel animate-fade-up">
                <span className="category-icon">{c.icon}</span>
                <h3>{c.name}</h3>
                <p>{c.blurb}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured */}
        <section className="section">
          <div className="section-head">
            <h2>Featured Products</h2>
            <Link to="/search?q=" className="link-more">See all →</Link>
          </div>
          {products === null ? (
            <ProductGridSkeleton />
          ) : (
            <div className="grid grid-4">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>

        {/* Latest */}
        <section className="section">
          <div className="section-head">
            <h2>Latest Arrivals</h2>
          </div>
          {products === null ? (
            <ProductGridSkeleton />
          ) : (
            <div className="grid grid-4">
              {latest.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>

        {/* Best sellers */}
        <section className="section">
          <div className="section-head">
            <h2>Best Selling Products</h2>
          </div>
          {products === null ? (
            <ProductGridSkeleton />
          ) : (
            <div className="grid grid-4">
              {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>

        {/* Special offer banner */}
        <section className="section">
          <div className="offer-banner glass">
            <div>
              <span className="eyebrow">Special Offer</span>
              <h2>Free delivery on orders over Rs 5,000</h2>
              <p>Applies automatically at checkout across all of Pakistan.</p>
            </div>
            <Link to="/category/food" className="btn btn-primary">Shop Deals</Link>
          </div>
        </section>

        {/* Reviews */}
        <section className="section">
          <div className="section-head">
            <h2>What Customers Say</h2>
          </div>
          <div className="grid grid-3">
            {reviews.map((r) => (
              <div key={r.id} className="review-card glass-panel animate-fade-up">
                <span style={{ color: "var(--accent-3)" }}>{"★".repeat(r.rating)}</span>
                <p>"{r.text}"</p>
                <strong>{r.name}</strong>
                <span className="muted" style={{ fontSize: "0.8rem" }}>{r.city}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className="section">
          <div className="newsletter glass">
            <div>
              <h2>Get updates on new arrivals &amp; deals</h2>
              <p>No spam — just genuine offers, once in a while.</p>
            </div>
            {subscribed ? (
              <p className="form-success" style={{ margin: 0 }}>Thanks — you're subscribed!</p>
            ) : (
              <form
                className="newsletter-form"
                onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
              >
                <input type="email" required placeholder="you@email.com" aria-label="Email address" />
                <button className="btn btn-primary" type="submit">Subscribe</button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
