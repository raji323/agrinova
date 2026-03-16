import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyABOLQVqWLv0hYIax4dmRGjZ3ZmQNSlA1w",
  authDomain: "agrinova-b0f56.firebaseapp.com",
  projectId: "agrinova-b0f56",
  storageBucket: "agrinova-b0f56.appspot.com",
  messagingSenderId: "937617086625",
  appId: "1:937617086625:web:d01497ea49bd54a750b8e0",
  measurementId: "G-D8XY1KD1R8",
};

// Prevent "already initialized" error on hot-reload
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db, firebaseConfig };
