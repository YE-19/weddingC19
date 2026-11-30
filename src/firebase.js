import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC1jU6eOLFx1Aw4QlsVqqsbIB8SyFY5MlI",
  authDomain: "weddingc19.firebaseapp.com",
  projectId: "weddingc19",
  storageBucket: "weddingc19.firebasestorage.app",
  messagingSenderId: "633622338912",
  appId: "1:633622338912:web:c904ac87c6dc9793d49205",
  measurementId: "G-VXMZ3LPMPT"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then(supported => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {});
}

export { analytics, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp };
export default app;