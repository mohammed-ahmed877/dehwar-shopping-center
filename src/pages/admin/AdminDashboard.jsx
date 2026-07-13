import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../../services/productService";
import { fetchAllOrders } from "../../services/orderService";
import { isFirebaseConfigured } from "../../firebase/config";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
    fetchAllOrders().then(setOrders);
  }, []);

  const totalSales = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const customerIds = new Set(orders.map((o) => o.userId).filter(Boolean));
  const recentOrders = orders.slice(0, 5);

  // Last 6 "buckets" of demo sales data for the chart when no real orders exist yet.
  const chartData = orders.length
    ? groupOrdersByDay(orders)
    : [4200, 6800, 5100, 9200, 7400, 8800, 6100].map((v, i) => ({ label: `D${i + 1}`, value: v }));

  const maxVal = Math.max(...chartData.map((d) => d.value), 1);

  return (
    <div>
      <h2>Dashboard</h2>

      {!isFirebaseConfigured && (
        <div className="form-error" style={{ marginBottom: 20 }}>
          Firebase isn't connected yet — showing demo data. Add your keys to .env to see live numbers.
        </div>
      )}

      <div className="stat-cards">
        <div className="stat-card glass-panel">
          <span className="muted">Total Products</span>
          <div className="stat-value">{products.length}</div>
        </div>
        <div className="stat-card glass-panel">
          <span className="muted">Total Orders</span>
          <div className="stat-value">{orders.length}</div>
        </div>
        <div className="stat-card glass-panel">
          <span className="muted">Total Customers</span>
          <div className="stat-value">{customerIds.size}</div>
        </div>
        <div className="stat-card glass-panel">
          <span className="muted">Sales Summary</span>
          <div className="stat-value">Rs {totalSales.toLocaleString()}</div>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 32 }}>
        <div className="glass-panel" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 8 }}>Sales Trend</h3>
          <div className="bar-chart">
            {chartData.map((d, i) => (
              <div className="bar-chart-col" key={i}>
                <div className="bar-chart-bar" style={{ height: `${(d.value / maxVal) * 100}%` }} />
                <span className="bar-chart-label">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 14 }}>Quick Actions</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Link to="/admin/products" className="btn btn-primary btn-block">+ Add Product</Link>
            <Link to="/admin/categories" className="btn btn-secondary btn-block">Manage Categories</Link>
            <Link to="/admin/orders" className="btn btn-secondary btn-block">View Orders</Link>
            <Link to="/admin/banner" className="btn btn-secondary btn-block">Edit Homepage Banner</Link>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 20 }}>
        <h3 style={{ marginBottom: 14 }}>Recent Orders</h3>
        {recentOrders.length === 0 ? (
          <p className="muted">No orders yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="mono">#{o.id.slice(0, 8)}</td>
                    <td>{o.customer?.name || "—"}</td>
                    <td className="mono">Rs {o.total?.toLocaleString()}</td>
                    <td><span className="badge badge-muted">{o.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function groupOrdersByDay(orders) {
  const map = {};
  orders.forEach((o) => {
    const day = new Date(o.createdAt).toLocaleDateString("en-PK", { weekday: "short" });
    map[day] = (map[day] || 0) + (o.total || 0);
  });
  return Object.entries(map).map(([label, value]) => ({ label, value }));
}
