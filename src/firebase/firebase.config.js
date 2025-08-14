import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
apiKey: "AIzaSyAnqZZbSTbWTeMNxZ5PXsHagYVSQ-x_tu8",
authDomain: "react-oauth-d517b.firebaseapp.com",
projectId: "react-oauth-d517b",
storageBucket: "react-oauth-d517b.firebasestorage.app",
messagingSenderId: "822071241961",
appId: "1:822071241961:web:a41e53999e24ce444e9478",
measurementId: "G-CZEQFTZL7F"
};
// Initialize Firebase
initializeApp(firebaseConfig);
const auth = getAuth();
export  {auth}
