import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAK8RjjyPevHQsfrd_Mz6wAtT8olmj5G7Y",
  authDomain: "todolist-f752f.firebaseapp.com",
  projectId: "todolist-f752f",
  storageBucket: "todolist-f752f.firebasestorage.app",
  messagingSenderId: "156670151850",
  appId: "1:156670151850:web:b605155271f0d0be7fd4d3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;