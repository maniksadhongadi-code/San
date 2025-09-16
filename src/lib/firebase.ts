// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "studio-7147637521-ed8a2",
  appId: "1:111882329568:web:70463a869254284d73df85",
  storageBucket: "studio-7147637521-ed8a2.firebasestorage.app",
  apiKey: "AIzaSyDXig1WLLHyCTN89_l5l33n1AOE81aCFHE",
  authDomain: "studio-7147637521-ed8a2.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "111882329568"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };
