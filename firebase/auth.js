import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
} from "firebase/auth"
import { ref, set, get } from "firebase/database"
import { auth, database } from "./config"

// Register a new user
export const registerUser = async (email, password, username, userType) => {
  console.log(`Registering user: ${email} as ${userType}`)
  try {
    // Create user with email and password
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user
    console.log(`User created with UID: ${user.uid}`)

    // Update profile with display name
    await updateProfile(user, {
      displayName: username,
    })
    console.log(`Profile updated for ${username}`)

    // Create user document in Realtime Database
    const userData = {
      uid: user.uid,
      username,
      email,
      userType,
      createdAt: new Date().toISOString(),
      pets: [],
    }

    await set(ref(database, `users/${user.uid}`), userData)
    console.log(`User document created in Realtime Database`)

    return { success: true, user, userData }
  } catch (error) {
    console.error("Registration error:", error)
    return { success: false, error: error.message }
  }
}

// Login user
export const loginUser = async (email, password) => {
  console.log(`Attempting login for: ${email}`)
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    const user = userCredential.user
    console.log(`User logged in: ${user.uid}`)

    // Get user data from Realtime Database
    const userSnapshot = await get(ref(database, `users/${user.uid}`))
    let userData = null

    if (userSnapshot.exists()) {
      userData = userSnapshot.val()
      console.log(`User data retrieved:`, userData)
    } else {
      console.log(`No user document found for ${user.uid}`)
    }

    return { success: true, user, userData }
  } catch (error) {
    // Don't log the error to console to avoid the red error screen
    // Instead, return the error in a structured way

    // Handle all possible authentication errors
    if (
      error.code === "auth/wrong-password" ||
      error.code === "auth/invalid-credential" ||
      error.code === "auth/invalid-email" ||
      error.code === "auth/user-not-found"
    ) {
      return {
        success: false,
        error: "Invalid email or password. Please check your credentials and try again.",
        code: error.code,
      }
    } else if (error.code === "auth/too-many-requests") {
      return {
        success: false,
        error: "Too many failed login attempts. Please try again later or reset your password.",
        code: error.code,
      }
    } else if (error.code === "auth/user-disabled") {
      return {
        success: false,
        error: "This account has been disabled. Please contact support.",
        code: error.code,
      }
    }

    // Default error message
    return { success: false, error: error.message, code: error.code }
  }
}

// Reset password
export const resetPassword = async (email) => {
  console.log(`Sending password reset email to: ${email}`)
  try {
    await sendPasswordResetEmail(auth, email)
    console.log(`Password reset email sent to ${email}`)
    return { success: true }
  } catch (error) {
    // Don't log the error to console

    // Provide more specific error messages for password reset
    if (error.code === "auth/user-not-found") {
      return { success: false, error: "No account found with this email. Please check your email address." }
    } else if (error.code === "auth/invalid-email") {
      return { success: false, error: "Invalid email format. Please enter a valid email address." }
    }

    return { success: false, error: error.message }
  }
}

// Sign out user
export const logoutUser = async () => {
  console.log("Signing out user")
  try {
    await signOut(auth)
    console.log("User signed out successfully")
    return { success: true }
  } catch (error) {
    // Don't log the error to console
    return { success: false, error: error.message }
  }
}

// Get current user data
export const getCurrentUserData = async () => {
  try {
    const user = auth.currentUser
    if (!user) {
      console.log("No user logged in")
      return { success: false, error: "No user logged in" }
    }

    console.log(`Getting data for current user: ${user.uid}`)
    const userSnapshot = await get(ref(database, `users/${user.uid}`))

    if (userSnapshot.exists()) {
      const userData = userSnapshot.val()
      console.log("User data retrieved:", userData)
      return { success: true, user, userData }
    } else {
      console.log("No user document found")
      return { success: false, error: "User document not found" }
    }
  } catch (error) {
    // Don't log the error to console
    return { success: false, error: error.message }
  }
}





  