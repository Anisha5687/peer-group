// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDpTkkNWqsqcGQsjkyfJyityv3c5v_I12c",
  authDomain: "peer-group.firebaseapp.com",
  projectId: "peer-group",
  storageBucket: "peer-group.firebasestorage.app",
  messagingSenderId: "902354532420",
  appId: "1:902354532420:web:ddcca97b557fe3411b6411"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();