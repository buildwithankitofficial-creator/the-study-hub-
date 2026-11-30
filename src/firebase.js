import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBws9tiQcLUcjz7KuYM1DJkodtehGeIGYI",
  authDomain: "the-study-hub-abe7a.firebaseapp.com",
  projectId: "the-study-hub-abe7a",
  storageBucket: "the-study-hub-abe7a.firebasestorage.app",
  messagingSenderId: "62434760902",
  appId: "1:62434760902:web:f617412a94f48d470d5fc7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
