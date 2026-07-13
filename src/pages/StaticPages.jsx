import { Link } from "react-router-dom";

export function About() {
  return (
    <div className="container page">
      <h2>About Dehwar Shopping Center</h2>
      <p style={{ maxWidth: 700, marginTop: 16 }}>
        Dehwar Shopping Center is an online store built for Pakistani customers,
        offering mobile accessories, kitchen items, food and clothes — all with
        genuine products and Cash on Delivery through TCS Courier nationwide.
      </p>
    </div>
  );
}

export function Contact() {
  return (
    <div className="container page">
      <h2>Contact Us</h2>
      <div className="glass-panel" style={{ maxWidth: 480, marginTop: 16, padding: 24 }}>
        <p>📧 support@dehwar.com</p>
        <p style={{ marginTop: 10 }}>📞 +92 300 0000000</p>
        <p style={{ marginTop: 10 }}>📍 Karachi, Pakistan</p>
      </div>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <div className="container page">
      <h2>Privacy Policy</h2>
      <p style={{ maxWidth: 700, marginTop: 16 }}>
        We collect only the information needed to process your orders — name,
        contact details and delivery address. We never sell your data to third
        parties. Update this page with your business's actual privacy practices
        before going live.
      </p>
    </div>
  );
}

export function Terms() {
  return (
    <div className="container page">
      <h2>Terms &amp; Conditions</h2>
      <p style={{ maxWidth: 700, marginTop: 16 }}>
        By placing an order on Dehwar Shopping Center, you agree to pay the
        listed price on delivery and provide accurate contact and address
        details. Update this page with your business's actual terms before
        going live.
      </p>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="container page text-center">
      <h2>404 — Page Not Found</h2>
      <p style={{ marginTop: 12 }}>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 20 }}>Back to Home</Link>
    </div>
  );
}
