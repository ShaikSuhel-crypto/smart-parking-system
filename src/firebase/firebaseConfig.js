import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBbn8Z9goSl2XAMJm2k8hnNGLoYjp3Z-T0",
  authDomain: "smart-parking-system-2ec90.firebaseapp.com",
  projectId: "smart-parking-system-2ec90",
  storageBucket: "smart-parking-system-2ec90.firebasestorage.app",
  messagingSenderId: "139873699138",
  appId: "1:139873699138:web:eea0460e9fd27eefd5b4db"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
