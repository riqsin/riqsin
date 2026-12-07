// --- FIREBASE ---

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// --- ACA VA TU CONFIG QUE COPIASTE ---
// --- Copia solo desde const firebaseConfig hasta el } ---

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