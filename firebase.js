// ── Vaultora Capital — Firebase Config ──
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyDqpisHE31KO0wEN3gQwWOYZPHpgUCVIGs",
  authDomain: "vaultora-site.firebaseapp.com",
  databaseURL: "https://vaultora-site-default-rtdb.firebaseio.com",
  projectId: "vaultora-site",
  storageBucket: "vaultora-site.firebasestorage.app",
  messagingSenderId: "45703389328",
  appId: "1:45703389328:web:d4c833fa32792eb8017815",
  measurementId: "G-5N8M4HK8L3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const analytics = getAnalytics(app);
