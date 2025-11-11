// Importa o necessário do Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Firestore

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCKLYaxpFhnKjA1sue3J9fosVxC9vlYYLE",
  authDomain: "projetoreact-95f02.firebaseapp.com",
  projectId: "projetoreact-95f02",
  storageBucket: "projetoreact-95f02.appspot.com", // corrigido .firebasestorage.app → .appspot.com
  messagingSenderId: "245039232303",
  appId: "1:245039232303:web:9558f2033233c1f555ddda",
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa Firestore
export const db = getFirestore(app);
