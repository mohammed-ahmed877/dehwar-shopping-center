import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../services/orderService";
import "./Checkout.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  city: "",
  address: "",
  postalCode: "",
  notes: "",
};

export default function Checkout() {
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    ...initialForm,
    name: currentUser?.displayName || "",
    email: currentUser?.email || "",
  });
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState(null);

  if (items.length === 0 && !orderId) {
    navigate("/cart");
    return null;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setPlacing(true);
    try {
      const id = await createOrder({
        userId: currentUser?.uid || "guest",
        customer: form,
        items,
        subtotal,
        deliveryFee,
        total,
        paymentMethod: "Cash on Delivery",
        shipping: { method: "TCS Courier", estimatedDays: "3-5 business days" },
      });
      setOrderId(id);
      clearCart();
    } catch (err) {
      setError(err.message || "Could not place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  }

  if (orderId) {
    return (
      <div className="container page text-center">
        <div className="glass" style={{ maxWidth: 480, margin: "0 auto", padding: 40 }}>
          <div style={{ fontSize: "2.5rem" }}>✅</div>
          <h2 style={{ margin: "12px 0" }}>Order Placed!</h2>
          <p>Thank you — your Cash on Delivery order has been received.</p>
          <p className="mono" style={{ margin: "12px 0" }}>Order ID: {orderId}</p>
          <p className="muted">
            Shipping via TCS Courier, estimated delivery in 3–5 business days.
            A tracking number will be added once dispatched.
          </p>
          <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate("/orders")}>
            View My Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      <h2 style={{ marginBottom: 24 }}>Checkout</h2>
      <div className="checkout-layout">
        <form className="glass-panel checkout-form" onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}

          <div className="field">
            <label htmlFor="name">Full Name</label>
            <input id="name" name="name" required value={form.name} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" name="email" required value={form.email} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone Number</label>
            <input id="phone" name="phone" required value={form.phone} onChange={handleChange} placeholder="03xx-xxxxxxx" />
          </div>
          <div className="field">
            <label htmlFor="city">City</label>
            <input id="city" name="city" required value={form.city} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="address">Address</label>
            <textarea id="address" name="address" required rows={3} value={form.address} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="postalCode">Postal Code</label>
            <input id="postalCode" name="postalCode" value={form.postalCode} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="notes">Order Notes (optional)</label>
            <textarea id="notes" name="notes" rows={2} value={form.notes} onChange={handleChange} />
          </div>

          <div className="glass" style={{ padding: 16, marginBottom: 16 }}>
            <strong>Payment Method</strong>
            <p style={{ marginTop: 6 }}>💵 Cash on Delivery — pay when your order arrives.</p>
          </div>

          <button className="btn btn-primary btn-block" type="submit" disabled={placing}>
            {placing ? "Placing Order…" : `Place Order — Rs ${total.toLocaleString()}`}
          </button>
        </form>

        <div className="cart-summary glass">
          <h3>Order Summary</h3>
          {items.map((i) => (
            <div className="cart-summary-row" key={i.id}>
              <span>{i.name} × {i.qty}</span>
              <span className="mono">Rs {(i.price * i.qty).toLocaleString()}</span>
            </div>
          ))}
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span className="mono">Rs {subtotal.toLocaleString()}</span>
          </div>
          <div className="cart-summary-row">
            <span>Delivery (TCS Courier)</span>
            <span className="mono">{deliveryFee === 0 ? "Free" : `Rs ${deliveryFee.toLocaleString()}`}</span>
          </div>
          <div className="cart-summary-row cart-summary-total">
            <span>Total</span>
            <span className="mono">Rs {total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
