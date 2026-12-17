// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCU8G4vhRAqlRyj5kx6tA_qI0FW7QHJ7LU",
  authDomain: "vani-chat-cc57a.firebaseapp.com",
  projectId: "vani-chat-cc57a",
  storageBucket: "vani-chat-cc57a.firebasestorage.app",
  messagingSenderId: "727469143537",
  appId: "1:727469143537:web:312fb85fba389b3d834050",
  measurementId: "G-CBB2HHN5X3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
