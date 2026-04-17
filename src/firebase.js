import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCdfk_r0nXDYxueNSGcl5pD2UgS_hFcMaE",
  authDomain: "budgettracker-456fd.firebaseapp.com",
  projectId: "budgettracker-456fd",
  storageBucket: "budgettracker-456fd.firebasestorage.app",
  messagingSenderId: "964586404498",
  appId: "1:964586404498:web:fea965949c2148f1f9844b",
  measurementId: "G-GM3KYMSY1W"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);