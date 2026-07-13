import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchOrdersForUser } from "../services/orderService";
import { LineSkeleton } from "../components/LoadingSkeleton";

const statusColor = {
  Pending: "badge-muted",
  Processing: "badge-accent",
  Shipped: "badge-accent",
  Delivered: "badge-success",
  Cancelled: "badge-danger",
};

export default function Orders() {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    if (currentUser) fetchOrdersForUser(currentUser.uid).then(setOrders);
  }, [currentUser]);

  return (
    <div className="container page">
      <h2 style={{ marginBottom: 24 }}>My Orders</h2>

      {orders === null ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <LineSkeleton height={60} />
          <LineSkeleton height={60} />
        </div>
      ) : orders.length === 0 ? (
        <p>You haven't placed any orders yet — and demo mode doesn't persist orders until Firebase is connected.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {orders.map((o) => (
            <div key={o.id} className="glass-panel" style={{ padding: 18 }}>
              <div className="flex-between">
                <strong className="mono">#{o.id.slice(0, 8)}</strong>
                <span className={`badge ${statusColor[o.status] || "badge-muted"}`}>{o.status}</span>
              </div>
              <p style={{ marginTop: 6 }}>
                {o.items?.length} item{o.items?.length !== 1 ? "s" : ""} · Rs {o.total?.toLocaleString()} · Cash on Delivery
              </p>
              {o.trackingNumber && (
                <p className="mono muted" style={{ marginTop: 4 }}>Tracking: {o.trackingNumber}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
