// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Your Firebase Config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// DOM Elements
const loginForm = document.getElementById("loginForm");

// Login
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = loginForm.email.value;
  const password = loginForm.password.value;

  try {
    await signInWithEmailAndPassword(auth, email, password);

    alert("Login successful!");
  } catch (error) {
    alert(error.message);
  }
});

// Signup Example
async function signup(email, password) {
  try {
    await createUserWithEmailAndPassword(auth, email, password);

    alert("Account created!");
  } catch (error) {
    alert(error.message);
  }
}

// Google Login
const provider = new GoogleAuthProvider();

async function googleLogin() {
  try {
    await signInWithPopup(auth, provider);

    alert("Google login success!");
  } catch (error) {
    alert(error.message);
  }
}

// Logout
async function logoutUser() {
  await signOut(auth);
}

// Auth State
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Logged in:", user.email);
  } else {
    console.log("Logged out");
  }
});