import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Replace these values with your own Firebase Web App configuration
const firebaseConfig = {
  apiKey: "AIzaSyBRzV35IPavYA2Q2XKPxfteeoTM9RzQAe0",
  authDomain: "campuslostandfound-c8a21.firebaseapp.com",
  projectId: "campuslostandfound-c8a21",
  storageBucket: "campuslostandfound-c8a21.firebasestorage.app",
  messagingSenderId: "551814608258",
  appId: "1:551814608258:web:af272af9c286b4b4884b9b",
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize and export Cloud Firestore Database instance
export const db = getFirestore(app);
