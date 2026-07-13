import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../../firebase/config";
import { categories as demoCategories } from "../../data/products";

export default function AdminCategories() {
  const [categories, setCategories] = useState(demoCategories);
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🛍️");
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  async function load() {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const snap = await getDocs(collection(db, "categories"));
    if (!snap.empty) {
      setCategories(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    }
    setLoading(false);
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!name.trim() || !isFirebaseConfigured) return;
    await addDoc(collection(db, "categories"), { name, icon, blurb: "" });
    setName("");
    load();
  }

  async function handleDelete(id) {
    if (!isFirebaseConfigured) return;
    if (!confirm("Delete this category?")) return;
    await deleteDoc(doc(db, "categories", id));
    load();
  }

  return (
    <div>
      <h2>Categories</h2>
      {!isFirebaseConfigured && (
        <div className="form-error" style={{ marginBottom: 16 }}>
          Connect Firebase to add or remove categories — the four starter
          categories (Mobile Accessories, Kitchen Items, Food, Clothes) are
          shown from demo data below.
        </div>
      )}

      <form className="glass-panel" style={{ padding: 20, marginBottom: 24, display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap" }} onSubmit={handleAdd}>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>Icon (emoji)</label>
          <input value={icon} onChange={(e) => setIcon(e.target.value)} style={{ width: 70 }} />
        </div>
        <div className="field" style={{ marginBottom: 0, flex: 1 }}>
          <label>Category Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Home Decor" />
        </div>
        <button className="btn btn-primary" type="submit" disabled={!isFirebaseConfigured}>Add Category</button>
      </form>

      {loading ? (
        <p className="muted">Loading…</p>
      ) : (
        <div className="grid grid-4">
          {categories.map((c) => (
            <div key={c.id} className="glass-panel" style={{ padding: 20 }}>
              <span style={{ fontSize: "1.6rem" }}>{c.icon}</span>
              <h3 style={{ margin: "8px 0 4px" }}>{c.name}</h3>
              {c.id in {} ? null : null}
              <button
                className="btn btn-danger btn-sm"
                style={{ marginTop: 8 }}
                disabled={!isFirebaseConfigured}
                onClick={() => handleDelete(c.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
