// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "netflixgpt-b0ba9.firebaseapp.com",
  projectId: "netflixgpt-b0ba9",
  storageBucket: "netflixgpt-b0ba9.firebasestorage.app",
  messagingSenderId: "538061736014",
  appId: "1:538061736014:web:69e64c25a08e705f829b1f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth();