import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const { items, updateQty, removeFromCart, subtotal, deliveryFee, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container page text-center">
        <h2>Your cart is empty</h2>
        <p>Add some products to get started.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container page">
      <h2 style={{ marginBottom: 24 }}>Your Cart</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item glass-panel" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <Link to={`/product/${item.id}`}><strong>{item.name}</strong></Link>
                <span className="mono">Rs {item.price.toLocaleString()}</span>
              </div>
              <div className="qty-control">
                <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease quantity">−</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase quantity">+</button>
              </div>
              <div className="cart-item-total mono">Rs {(item.price * item.qty).toLocaleString()}</div>
              <button className="btn btn-ghost btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
        </div>

        <div className="cart-summary glass">
          <h3>Order Summary</h3>
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span className="mono">Rs {subtotal.toLocaleString()}</span>
          </div>
          <div className="cart-summary-row">
            <span>Delivery</span>
            <span className="mono">{deliveryFee === 0 ? "Free" : `Rs ${deliveryFee.toLocaleString()}`}</span>
          </div>
          <div className="cart-summary-row cart-summary-total">
            <span>Total</span>
            <span className="mono">Rs {total.toLocaleString()}</span>
          </div>
          <button className="btn btn-primary btn-block" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>
          <Link to="/" className="btn btn-secondary btn-block" style={{ marginTop: 10 }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
