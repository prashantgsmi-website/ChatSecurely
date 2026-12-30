import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDR0VnMLlBjphoP4Sv586VXOiNkexnzV8U",
  authDomain: "chatly-cc825.firebaseapp.com",
  projectId: "chatly-cc825",
  storageBucket: "chatly-cc825.firebasestorage.app",
  messagingSenderId: "496905634937",
  appId: "1:496905634937:web:021a3a887c42ce742780a8"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
