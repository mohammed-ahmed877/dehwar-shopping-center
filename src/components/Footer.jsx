import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="navbar-logo-mark">D</span>
            <span>Dehwar Shopping Center</span>
          </div>
          <p>
            Genuine mobile accessories, kitchen items, food and clothes —
            delivered nationwide across Pakistan with Cash on Delivery.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="WhatsApp">💬</a>
          </div>
        </div>

        <div>
          <h4>About</h4>
          <Link to="/about">Our Story</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/">Careers</Link>
        </div>

        <div>
          <h4>Legal</h4>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
          <Link to="/">Return Policy</Link>
        </div>

        <div>
          <h4>Shop</h4>
          <Link to="/category/mobile-accessories">Mobile Accessories</Link>
          <Link to="/category/kitchen-items">Kitchen Items</Link>
          <Link to="/category/food">Food</Link>
          <Link to="/category/clothes">Clothes</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Dehwar Shopping Center. All rights reserved.</p>
      </div>
    </footer>
  );
}
