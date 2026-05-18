// Firebase SDK

import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

  getFirestore,
  collection,
  addDoc

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase Config

const firebaseConfig = {

  apiKey: "AIzaSyDDiqW8kMJcWb9mWmQMLY7NySF8X1ALun4",

  authDomain: "dumble-foods.firebaseapp.com",

  projectId: "dumble-foods",

  storageBucket: "dumble-foods.firebasestorage.app",

  messagingSenderId: "808878286575",

  appId: "1:808878286575:web:8d9b740a3f7dca81ce5d1a",

  measurementId: "G-5GBDL300M7"

};

// Initialize Firebase

const app =
initializeApp(firebaseConfig);

const db =
getFirestore(app);

export {

  db,
  collection,
  addDoc

};