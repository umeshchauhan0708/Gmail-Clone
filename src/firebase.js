

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database"; 
import { GoogleAuthProvider,getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB17c_U4Fi50gqjo2_oFEgwBvxFuU9XWFE",
  authDomain:  "clone-953c9.firebaseapp.com",
  projectId: "clone-953c9",
  storageBucket:  "clone-953c9.appspot.com",
  messagingSenderId: "2152886497",
  appId: "1:2152886497:web:c971d78e4ce5575bd407a0",
  measurementId:  "G-2WWR2ZQGSF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();