import { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage, isFirebaseConfigured } from "../../firebase/config";
import { heroBanner as demoBanner } from "../../data/products";

export default function AdminBanner() {
  const [banner, setBanner] = useState(demoBanner);
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    async function load() {
      if (!isFirebaseConfigured) return;
      const snap = await getDoc(doc(db, "settings", "homepageBanner"));
      if (snap.exists()) setBanner(snap.data());
    }
    load();
  }, []);

  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file || !isFirebaseConfigured) return;
    setUploading(true);
    try {
      const storageRef = ref(storage, `banner/${Date.now()}-${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setBanner((b) => ({ ...b, image: url }));
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!isFirebaseConfigured) return;
    await setDoc(doc(db, "settings", "homepageBanner"), banner);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div>
      <h2>Homepage Banner</h2>
      {!isFirebaseConfigured && (
        <div className="form-error" style={{ marginBottom: 16 }}>
          Connect Firebase to save changes — editing here is disabled in demo mode.
        </div>
      )}
      {saved && <div className="form-success">Banner updated.</div>}

      <form className="glass-panel" style={{ padding: 24, maxWidth: 560 }} onSubmit={handleSave}>
        <div className="field">
          <label>Headline</label>
          <input
            value={banner.headline}
            onChange={(e) => setBanner({ ...banner, headline: e.target.value })}
            disabled={!isFirebaseConfigured}
          />
        </div>
        <div className="field">
          <label>Subtext</label>
          <textarea
            rows={3}
            value={banner.subtext}
            onChange={(e) => setBanner({ ...banner, subtext: e.target.value })}
            disabled={!isFirebaseConfigured}
          />
        </div>
        <div className="field">
          <label>Button Label</label>
          <input
            value={banner.ctaLabel}
            onChange={(e) => setBanner({ ...banner, ctaLabel: e.target.value })}
            disabled={!isFirebaseConfigured}
          />
        </div>
        <div className="field">
          <label>Banner Image</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} disabled={!isFirebaseConfigured} />
          {uploading && <span className="muted">Uploading…</span>}
          {banner.image && (
            <img src={banner.image} alt="" style={{ marginTop: 10, width: "100%", maxWidth: 300, borderRadius: 12 }} />
          )}
        </div>
        <button className="btn btn-primary btn-block" type="submit" disabled={!isFirebaseConfigured}>
          Save Banner
        </button>
      </form>
    </div>
  );
}
