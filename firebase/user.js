import { ref, update, get } from "firebase/database"
import { database } from "./config"

// Add a pet to user profile
export const addPet = async (userId, petData) => {
  try {
    const userRef = ref(database, `users/${userId}`)
    const userSnapshot = await get(userRef)

    if (!userSnapshot.exists()) {
      return { success: false, error: "User not found" }
    }

    const userData = userSnapshot.val()
    const pets = userData.pets || []

    // Create a new pet with unique ID
    const newPet = {
      id: Date.now().toString(), // Simple ID generation
      ...petData,
      createdAt: new Date().toISOString(),
    }

    // Add pet to user's pets array
    pets.push(newPet)

    // Update the user's pets in the database
    await update(userRef, { pets })

    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Remove a pet from user profile
export const removePet = async (userId, petId) => {
  try {
    const userRef = ref(database, `users/${userId}`)
    const userSnapshot = await get(userRef)

    if (!userSnapshot.exists()) {
      return { success: false, error: "User not found" }
    }

    const userData = userSnapshot.val()
    let pets = userData.pets || []

    // Filter out the pet to remove
    pets = pets.filter((pet) => pet.id !== petId)

    // Update the user's pets in the database
    await update(userRef, { pets })

    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Update user profile
export const updateUserProfile = async (userId, profileData) => {
  try {
    const userRef = ref(database, `users/${userId}`)

    await update(userRef, {
      ...profileData,
      updatedAt: new Date().toISOString(),
    })

    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Add a booking
export const addBooking = async (userId, bookingData) => {
  try {
    const userRef = ref(database, `users/${userId}`)
    const userSnapshot = await get(userRef)

    if (!userSnapshot.exists()) {
      return { success: false, error: "User not found" }
    }

    const userData = userSnapshot.val()
    const bookings = userData.bookings || []

    // Create a new booking with unique ID
    const newBooking = {
      id: Date.now().toString(),
      ...bookingData,
      createdAt: new Date().toISOString(),
      status: "pending",
    }

    // Add booking to user's bookings array
    bookings.push(newBooking)

    // Update the user's bookings in the database
    await update(userRef, { bookings })

    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
}


