import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCU4aD8nqVpxiqMcmt0YictS-QHmMxpu5Y",
  authDomain: "bazaarcom-c0635.firebaseapp.com",
  databaseURL:
    "https://bazaarcom-c0635-default-rtdb.europe-west1.firebasedatabase.app/",
  projectId: "bazaarcom-c0635",
  storageBucket: "bazaarcom-c0635.firebasestorage.app",
  messagingSenderId: "848639174664",
  appId: "1:848639174664:web:6b6a48ce757de255b6c9bd",
  measurementId: "G-ZC4NWGW703",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const database = getDatabase(app);
export { database, db };
