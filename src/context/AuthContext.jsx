import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, isFirebaseConfigured, ADMIN_EMAIL } from "../firebase/config";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const isAdmin = Boolean(
    currentUser && currentUser.email === ADMIN_EMAIL
  );

  async function register({ name, email, password }) {
    if (!isFirebaseConfigured) throw new Error("Connect Firebase first — see .env.example.");
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    await setDoc(doc(db, "users", cred.user.uid), {
      name,
      email,
      createdAt: serverTimestamp(),
    });
    return cred.user;
  }

  async function login(email, password) {
    if (!isFirebaseConfigured) throw new Error("Connect Firebase first — see .env.example.");
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  }

  async function logout() {
    if (!isFirebaseConfigured) return;
    await signOut(auth);
  }

  async function resetPassword(email) {
    if (!isFirebaseConfigured) throw new Error("Connect Firebase first — see .env.example.");
    await sendPasswordResetEmail(auth, email);
  }

  async function getUserProfile(uid) {
    if (!isFirebaseConfigured) return null;
    const snap = await getDoc(doc(db, "users", uid));
    return snap.exists() ? snap.data() : null;
  }

  const value = {
    currentUser,
    isAdmin,
    loading,
    register,
    login,
    logout,
    resetPassword,
    getUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
