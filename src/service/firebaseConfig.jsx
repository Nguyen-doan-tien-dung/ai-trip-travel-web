// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyADWgkOmNCS0V66n4yd5dN74nsu1t6w0Cw",
  authDomain: "ai-travel-planner-a31fd.firebaseapp.com",
  projectId: "ai-travel-planner-a31fd",
  storageBucket: "ai-travel-planner-a31fd.firebasestorage.app",
  messagingSenderId: "747005163617",
  appId: "1:747005163617:web:6367c33938851c802a9220"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);