import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC_cSU-dsRiq5ty2-uC6OUm2vPK_BAwkC8",
  authDomain: "attendance-system-8fff8.firebaseapp.com",
  projectId: "attendance-system-8fff8",
  storageBucket: "attendance-system-8fff8.firebasestorage.app",
  messagingSenderId: "319052908002",
  appId: "1:319052908002:web:3ae118a3ff45ac73a565bb",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);