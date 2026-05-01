import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

const firebaseConfig = {
   
  apiKey: "AIzaSyBg2mKq-jtKXpL5dfkxL8swO_TkXsvbNl0",
  authDomain: "fir-1-3c07d.firebaseapp.com",
  projectId: "fir-1-3c07d",
  storageBucket: "fir-1-3c07d.firebasestorage.app",
  messagingSenderId: "899746186199",
  appId: "1:899746186199:web:062bf63c93336eaa8ec192",
  measurementId: "G-W17HGGX5XT"

};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
