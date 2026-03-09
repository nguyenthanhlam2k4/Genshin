// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCCsaM5IrlIPcKEFehpOUtUzzV5Jb7mw0o",
//   authDomain: "genshin-a4ba2.firebaseapp.com",
//   projectId: "genshin-a4ba2",
//   storageBucket: "genshin-a4ba2.firebasestorage.app",
//   messagingSenderId: "262666634492",
//   appId: "1:262666634492:web:1f8e50fed1c08fdaca8379",
  // measurementId: "G-3DW73QBLVJ"
// };

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// export const dulieu = initializeApp(firebaseConfig);
// export const db = getFirestore(dulieu);

// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCCsaM5IrlIPcKEFehpOUtUzzV5Jb7mw0o",
  authDomain: "genshin-a4ba2.firebaseapp.com",
  projectId: "genshin-a4ba2",
  storageBucket: "genshin-a4ba2.firebasestorage.app",
  messagingSenderId: "262666634492",
  appId: "1:262666634492:web:1f8e50fed1c08fdaca8379",
};

export const dulieu = initializeApp(firebaseConfig);
export const db = getFirestore(dulieu);
