// 🔥 IMPORT FIREBASE
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// 🔥 CONFIG FIREBASE (TA VRAIE CONFIG)
const firebaseConfig = {
  apiKey: "AIzaSy....",
  authDomain: "famille-connect.firebaseapp.com",
  projectId: "famille-connect",
  storageBucket: "famille-connect.appspot.com",
  messagingSenderId: "1002302753222",
  appId: "1:1002302753222:web:.....",
  measurementId: "G-....."
};


// 🔥 INITIALISATION
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


// 🔐 LOGIN ANONYME
window.login = async function () {
  try {
    await signInAnonymously(auth);
    alert("Connecté !");
  } catch (error) {
    alert("Erreur : " + error.message);
  }
};


// 👀 SURVEILLANCE CONNEXION
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Utilisateur connecté :", user.uid);
  }
});
