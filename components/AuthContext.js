"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { initializeApp } from "firebase/app"
import { getAuth, onAuthStateChanged } from "firebase/auth"
import { getDatabase, ref, onValue } from "firebase/database"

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

// Initialize Firebase directly in this file
let app
let auth
let database

// Check if Firebase is already initialized
try {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  database = getDatabase(app)
} catch (error) {
  console.log("Firebase initialization error:", error)
}

// Create context
const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authChecked, setAuthChecked] = useState(false)
  const [authError, setAuthError] = useState(null)

  useEffect(() => {
    console.log("Setting up auth state listener")

    if (!auth) {
      setAuthError("Firebase authentication not initialized")
      setLoading(false)
      setAuthChecked(true)
      return
    }

    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log("Auth state changed:", user ? `User: ${user.uid}` : "No user")

      setCurrentUser(user)

      if (user) {
        // Get user data from Realtime Database
        try {
          const userRef = ref(database, `users/${user.uid}`)

          // Set up a listener for real-time updates
          const userListener = onValue(
            userRef,
            (snapshot) => {
              if (snapshot.exists()) {
                const data = snapshot.val()
                console.log("User data retrieved:", data)
                setUserData(data)
              } else {
                console.log("No user data found in database")
                setUserData(null)
              }

              setLoading(false)
              setAuthChecked(true)
            },
            (error) => {
              console.log("Database read error:", error)
              setAuthError(error.message)
              setUserData(null)
              setLoading(false)
              setAuthChecked(true)
            },
          )

          // Return a cleanup function
          return () => {
            console.log("Cleaning up user data listener")
            userListener()
          }
        } catch (error) {
          console.log("Error setting up user data listener:", error)
          setAuthError(error.message)
          setUserData(null)
          setLoading(false)
          setAuthChecked(true)
        }
      } else {
        console.log("No user, clearing user data")
        setUserData(null)
        setLoading(false)
        setAuthChecked(true)
      }
    })

    // Cleanup subscription
    return () => {
      console.log("Cleaning up auth state listener")
      unsubscribe()
    }
  }, [])

  // Debug logging
  useEffect(() => {
    console.log("Auth Context State:", {
      isAuthenticated: !!currentUser,
      userType: userData?.userType || "none",
      loading,
      authChecked,
      authError,
    })
  }, [currentUser, userData, loading, authChecked, authError])

  // Sign out function
  const signOut = async () => {
    try {
      if (auth) {
        await auth.signOut()
        console.log("User signed out successfully")
      } else {
        console.log("Auth not initialized")
      }
    } catch (error) {
      console.log("Error signing out:", error)
    }
  }

  const value = {
    currentUser,
    userData,
    loading,
    authChecked,
    authError,
    isAuthenticated: !!currentUser,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}


