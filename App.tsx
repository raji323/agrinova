import { getApps, initializeApp } from "firebase/app";
import { getAnalytics, logEvent } from "firebase/analytics";
import { firebaseConfig } from "./src/config/firebaseConfig"; // your config file

try {
  if (getApps().length === 0) {
    const app = initializeApp(firebaseConfig);
    const analytics = getAnalytics(app);
    logEvent(analytics, 'app_start');
  }
} catch (error) {
  console.warn("Firebase initialization error in App.tsx:", error);
}
