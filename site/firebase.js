import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
export { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyC-W2EBBBtqrRdgMSiFxm9vz5PTDv_sJFI",
  authDomain: "webdesign-4ccea.firebaseapp.com",
  projectId: "webdesign-4ccea",
  storageBucket: "webdesign-4ccea.firebasestorage.app",
  messagingSenderId: "480506132382",
  appId: "1:480506132382:web:d0b183b02e257de3edc88f",
});
export const auth = getAuth(app);
export const db = getFirestore(app);