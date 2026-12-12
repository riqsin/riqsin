// --- FIREBASE ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, addDoc, setDoc, getDocs, getDoc, doc, updateDoc, deleteDoc, query, where, orderBy, runTransaction, increment } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// --- TU CONFIG ---
const firebaseConfig = {
  apiKey: "AIzaSyC-SUzayJbM5I3ix1hL7II3OBjFt971B-o",
  authDomain: "riqsin-3631f.firebaseapp.com",
  projectId: "riqsin-3631f",
  storageBucket: "riqsin-3631f.firebasestorage.app",
  messagingSenderId: "353660756410",
  appId: "1:353660756410:web:0d6c5274d00f6bd2797d83"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// --- Para que lo puedan usar carrito.js, mascotas.js, sidebar.js ---
window.firebaseAuth = {
  onAuthStateChanged: (callback) => onAuthStateChanged(auth, callback),
  get currentUser(){ return auth.currentUser; }
};

window.firebaseDB = {
  db,
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  runTransaction,
  increment
};

window.firebaseListo = true;