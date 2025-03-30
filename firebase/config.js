import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getDatabase } from "firebase/database"

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAcPU4zZvhd7sRg-VqBEnPHZTo2DP8EG-s",
  authDomain: "petapp-b22ea.firebaseapp.com",
  projectId: "petapp-b22ea",
  storageBucket: "petapp-b22ea.firebasestorage.app",
  messagingSenderId: "594527120009",
  appId: "1:594527120009:web:2f089f574c8b174ff87458",
  measurementId: "G-S9P9JZMH1H",
  databaseURL: "https://petapp-b22ea-default-rtdb.firebaseio.com/",
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const database = getDatabase(app)






