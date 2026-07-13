import { useEffect, useState } from "react";
import { fetchAllOrders, updateOrderStatus } from "../../services/orderService";
import { isFirebaseConfigured } from "../../firebase/config";

const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setOrders(await fetchAllOrders());
    setLoading(false);
  }

  async function handleStatusChange(orderId, status) {
    await updateOrderStatus(orderId, status);
    load();
  }

  async function handleTrackingChange(orderId, currentStatus, trackingNumber) {
    await updateOrderStatus(orderId, currentStatus, trackingNumber);
    load();
  }

  return (
    <div>
      <h2>Orders</h2>
      {!isFirebaseConfigured && (
        <div className="form-error" style={{ marginBottom: 16 }}>
          Connect Firebase to see and manage real customer orders here.
        </div>
      )}

      {loading ? (
        <p className="muted">Loading…</p>
      ) : orders.length === 0 ? (
        <p className="muted">No orders yet.</p>
      ) : (
        <div className="admin-table-wrap glass-panel" style={{ padding: 8 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Tracking #</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="mono">#{o.id.slice(0, 8)}</td>
                  <td>
                    <div>{o.customer?.name}</div>
                    <div className="muted" style={{ fontSize: "0.78rem" }}>{o.customer?.city}</div>
                  </td>
                  <td className="mono">Rs {o.total?.toLocaleString()}</td>
                  <td>
                    <select
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                      style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--bg-elevated)", color: "var(--text-primary)" }}
                    >
                      {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <input
                      defaultValue={o.trackingNumber || ""}
                      placeholder="TCS-XXXXXXX"
                      style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--bg-elevated)", color: "var(--text-primary)", width: 130 }}
                      onBlur={(e) => handleTrackingChange(o.id, o.status, e.target.value)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
