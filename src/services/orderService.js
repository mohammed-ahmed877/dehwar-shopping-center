import {
  collection,
  doc,
  addDoc,
  updateDoc,
  getDocs,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase/config";

const COLLECTION = "orders";

export async function createOrder(order) {
  if (!isFirebaseConfigured) {
    // Demo mode: fabricate an order id so the checkout flow can still be
    // demoed end-to-end without a backend connected.
    return "demo-" + Date.now();
  }
  const ref = await addDoc(collection(db, COLLECTION), {
    ...order,
    status: "Pending",
    trackingNumber: null,
    createdAt: Date.now(),
  });
  return ref.id;
}

export async function fetchOrdersForUser(userId) {
  if (!isFirebaseConfigured) return [];
  try {
    const q = query(
      collection(db, COLLECTION),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error("fetchOrdersForUser failed:", err);
    return [];
  }
}

export async function fetchAllOrders() {
  if (!isFirebaseConfigured) return [];
  try {
    const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error("fetchAllOrders failed:", err);
    return [];
  }
}

export async function updateOrderStatus(orderId, status, trackingNumber) {
  if (!isFirebaseConfigured) return;
  const payload = { status };
  if (trackingNumber !== undefined) payload.trackingNumber = trackingNumber;
  await updateDoc(doc(db, COLLECTION, orderId), payload);
}
