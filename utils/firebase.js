// utils/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAAEN9_OsTJEIYoWUWewbTF2HCrE5ZaTMk",
  authDomain: "doctor-appoinment-booking-app1.firebaseapp.com",
  projectId: "doctor-appoinment-booking-app1",
  storageBucket: "doctor-appoinment-booking-app1.firebasestorage.app",
  messagingSenderId: "615884634557",
  appId: "1:615884634557:web:00f678f5c3341852043ad4",
  measurementId: "G-L0Z144BENE"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const firestore = getFirestore(app);
const storage = getStorage(app);

export { auth, firestore, storage };




// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyAAEN9_OsTJEIYoWUWewbTF2HCrE5ZaTMk",
//   authDomain: "doctor-appoinment-booking-app1.firebaseapp.com",
//   projectId: "doctor-appoinment-booking-app1",
//   storageBucket: "doctor-appoinment-booking-app1.firebasestorage.app",
//   messagingSenderId: "615884634557",
//   appId: "1:615884634557:web:00f678f5c3341852043ad4",
//   measurementId: "G-L0Z144BENE"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);