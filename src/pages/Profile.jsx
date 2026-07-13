import { useState } from "react";
import { Link } from "react-router-dom";
import { updateProfile } from "firebase/auth";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { currentUser } = useAuth();
  const [name, setName] = useState(currentUser?.displayName || "");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await updateProfile(currentUser, { displayName: name });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container page">
      <div className="glass form-card animate-fade-up">
        <h2 className="text-center" style={{ marginBottom: 24 }}>My Profile</h2>
        {error && <div className="form-error">{error}</div>}
        {saved && <div className="form-success">Profile updated.</div>}
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Full Name</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="field">
            <label>Email</label>
            <input value={currentUser?.email || ""} disabled />
          </div>
          <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
            {loading ? "Saving…" : "Save Changes"}
          </button>
        </form>
        <p className="text-center" style={{ marginTop: 16, fontSize: "0.85rem" }}>
          <Link to="/orders" className="link-more">View my orders →</Link>
        </p>
      </div>
    </div>
  );
}
