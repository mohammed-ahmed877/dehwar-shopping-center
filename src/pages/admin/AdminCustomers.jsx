import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../../firebase/config";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!isFirebaseConfigured) {
        setLoading(false);
        return;
      }
      try {
        const q = query(collection(db, "users"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);
        setCustomers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error("Failed to load customers:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div>
      <h2>Customers</h2>
      {!isFirebaseConfigured && (
        <div className="form-error" style={{ marginBottom: 16 }}>
          Connect Firebase to see real registered customers here.
        </div>
      )}

      {loading ? (
        <p className="muted">Loading…</p>
      ) : customers.length === 0 ? (
        <p className="muted">No customers have registered yet.</p>
      ) : (
        <div className="admin-table-wrap glass-panel" style={{ padding: 8 }}>
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td className="muted">
                    {c.createdAt?.toDate ? c.createdAt.toDate().toLocaleDateString() : "—"}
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
