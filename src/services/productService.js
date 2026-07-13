import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  orderBy,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase/config";
import { products as demoProducts } from "../data/products";

const COLLECTION = "products";

// Every function falls back to the demo catalogue when Firebase hasn't
// been configured yet, so the storefront is browsable immediately.

export async function fetchProducts() {
  if (!isFirebaseConfigured) return demoProducts;
  try {
    const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) return demoProducts;
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error("fetchProducts failed, falling back to demo data:", err);
    return demoProducts;
  }
}

export async function fetchProductById(id) {
  if (!isFirebaseConfigured) {
    return demoProducts.find((p) => p.id === id) || null;
  }
  try {
    const ref = doc(db, COLLECTION, id);
    const snap = await getDoc(ref);
    if (snap.exists()) return { id: snap.id, ...snap.data() };
    return demoProducts.find((p) => p.id === id) || null;
  } catch (err) {
    console.error("fetchProductById failed:", err);
    return demoProducts.find((p) => p.id === id) || null;
  }
}

export async function createProduct(productData) {
  if (!isFirebaseConfigured) {
    throw new Error("Connect Firebase before adding real products.");
  }
  const ref = await addDoc(collection(db, COLLECTION), {
    ...productData,
    createdAt: Date.now(),
  });
  return ref.id;
}

export async function updateProduct(id, productData) {
  if (!isFirebaseConfigured) {
    throw new Error("Connect Firebase before editing real products.");
  }
  await updateDoc(doc(db, COLLECTION, id), productData);
}

export async function deleteProduct(id) {
  if (!isFirebaseConfigured) {
    throw new Error("Connect Firebase before deleting real products.");
  }
  await deleteDoc(doc(db, COLLECTION, id));
}
