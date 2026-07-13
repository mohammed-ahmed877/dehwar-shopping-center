import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { categories } from "../data/products";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const { currentUser, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    setMenuOpen(false);
  }

  return (
    <header className="navbar glass">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <span className="navbar-logo-mark">D</span>
          <span>Dehwar</span>
        </Link>

        <button
          className="navbar-burger"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar-links ${menuOpen ? "is-open" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>

          <div
            className="navbar-dropdown"
            onMouseEnter={() => setCatOpen(true)}
            onMouseLeave={() => setCatOpen(false)}
          >
            <button className="navbar-dropdown-trigger" onClick={() => setCatOpen((o) => !o)}>
              Categories
            </button>
            {catOpen && (
              <div className="navbar-dropdown-menu glass-panel">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    to={`/category/${c.id}`}
                    onClick={() => { setCatOpen(false); setMenuOpen(false); }}
                  >
                    <span>{c.icon}</span> {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <form className="navbar-search" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Search products or categories…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
            <button type="submit" aria-label="Search">🔍</button>
          </form>

          <Link to="/cart" className="navbar-cart" onClick={() => setMenuOpen(false)}>
            🛒 Cart
            {itemCount > 0 && <span className="navbar-cart-count">{itemCount}</span>}
          </Link>

          {currentUser ? (
            <div className="navbar-user">
              <Link to="/profile" onClick={() => setMenuOpen(false)}>
                {currentUser.displayName || "Profile"}
              </Link>
              {isAdmin && (
                <Link to="/admin" className="badge badge-accent" onClick={() => setMenuOpen(false)}>
                  Admin
                </Link>
              )}
              <button className="btn btn-ghost btn-sm" onClick={() => { logout(); setMenuOpen(false); }}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
          )}

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
