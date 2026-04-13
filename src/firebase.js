// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "aiwebbuilder-fe1d5.firebaseapp.com",
  projectId: "aiwebbuilder-fe1d5",
  storageBucket: "aiwebbuilder-fe1d5.firebasestorage.app",
  messagingSenderId: "702304013687",
  appId: "1:702304013687:web:f4b4714259c29224a1a572",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
