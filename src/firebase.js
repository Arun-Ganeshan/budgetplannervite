// firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCSNPPKRqFC1Z6ZVyCj4GolbnXWLqDkTSw",
  authDomain: "budget-planner-2b2fa.firebaseapp.com",
  databaseURL: "https://budget-planner-2b2fa-default-rtdb.firebaseio.com",
  projectId: "budget-planner-2b2fa",
  storageBucket: "budget-planner-2b2fa.firebasestorage.app",
  messagingSenderId: "922509457316",
  appId: "1:922509457316:web:d23b4d408add4644483331",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
