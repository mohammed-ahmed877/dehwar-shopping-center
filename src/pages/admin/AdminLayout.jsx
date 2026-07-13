import { NavLink, Outlet } from "react-router-dom";
import "./Admin.css";

const links = [
  { to: "/admin", label: "Dashboard", icon: "📊", end: true },
  { to: "/admin/products", label: "Products", icon: "📦" },
  { to: "/admin/categories", label: "Categories", icon: "🗂️" },
  { to: "/admin/orders", label: "Orders", icon: "🧾" },
  { to: "/admin/customers", label: "Customers", icon: "👥" },
  { to: "/admin/banner", label: "Homepage Banner", icon: "🖼️" },
];

export default function AdminLayout() {
  return (
    <div className="container admin-shell">
      <aside className="admin-sidebar glass-panel">
        <h3 style={{ marginBottom: 16 }}>Admin Panel</h3>
        <nav className="admin-nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `admin-nav-link ${isActive ? "is-active" : ""}`}
            >
              <span>{l.icon}</span> {l.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
