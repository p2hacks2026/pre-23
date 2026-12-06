// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBUm5VVd_rb_Fi5BT-qXHPmqkXZMPMurfI",
  authDomain: "pre23-p2hacks.firebaseapp.com",
  projectId: "pre23-p2hacks",
  storageBucket: "pre23-p2hacks.firebasestorage.app",
  messagingSenderId: "263642668399",
  appId: "1:263642668399:web:cbf6765d84b5bd98d31c9a",
  measurementId: "G-2NWYRR301H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);