import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  deleteDoc,
  doc,
  setDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export async function saveUserProfile(user) {
  await setDoc(doc(db, "users", user.uid, "profile", "main"), {
    uid: user.uid,
    name: user.displayName || "User",
    email: user.email || "",
    avatar: user.photoURL || null,
  });
}

export async function addTransactionToDb(userId, transaction) {
  const transactionsRef = collection(db, "users", userId, "transactions");

  const result = await addDoc(transactionsRef, {
    ...transaction,
    createdAt: Date.now(),
  });

  return result.id;
}

export async function getTransactionsFromDb(userId) {
  const transactionsRef = collection(db, "users", userId, "transactions");
  const q = query(transactionsRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function deleteTransactionFromDb(userId, transactionId) {
  await deleteDoc(doc(db, "users", userId, "transactions", transactionId));
}