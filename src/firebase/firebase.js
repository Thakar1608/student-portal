
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDiklGK9GxdHw2v7-isDn8tPR_tDNngRb0",
  authDomain: "student-portal-auth-ceba7.firebaseapp.com",
  projectId: "student-portal-auth-ceba7",
  storageBucket: "student-portal-auth-ceba7.firebasestorage.app",
  messagingSenderId: "507587904985",
  appId: "1:507587904985:web:26fe2452c238c5604cc5c8",
  measurementId: "G-PHVLLLRMYZ"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth instance
export const auth = getAuth(app);

// ✅ GOOGLE PROVIDER (THIS LINE FIXES THE ERROR)
export const googleProvider = new GoogleAuthProvider();
