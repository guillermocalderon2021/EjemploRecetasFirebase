// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getFirestore } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js';
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "",
    authDomain: "proyecto-recetas-a2f0d.firebaseapp.com",
    projectId: "proyecto-recetas-a2f0d",
    storageBucket: "proyecto-recetas-a2f0d.firebasestorage.app",
    messagingSenderId: "952975238643",
    appId: "1:952975238643:web:2510dfc3ddc430767cde86"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db=getFirestore(app);
  export {db};