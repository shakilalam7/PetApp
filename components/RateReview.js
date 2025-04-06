"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native"
import { getDatabase, ref, push } from "firebase/database"
import { getAuth } from "firebase/auth"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"

const RateReview = ({ minderId, onReviewSubmitted }) => {
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState("")
  const [ownerName, setOwnerName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { isDarkmode } = useTheme()
  const auth = getAuth()

  useEffect(() => {
    // Get the current user's name if available
    if (auth.currentUser?.displayName) {
      setOwnerName(auth.currentUser.displayName)
    }
  }, [])

  const handleSubmit = async () => {
    if (rating === 0) {
      Alert.alert("Rating Required", "Please select a rating before submitting.")
      return
    }

    try {
      setIsSubmitting(true)
      console.log("Starting review submission process...")

      // Create the review data object
      const reviewData = {
        minderId: minderId || "all",
        rating,
        review: review.trim() || "No comment provided",
        ownerName: ownerName || "Anonymous",
        ownerId: auth.currentUser?.uid || "anonymous",
        createdAt: new Date().toISOString(),
      }

      console.log("Review data prepared:", reviewData)

      // Use Realtime Database instead of Firestore
      const database = getDatabase()
      const reviewsRef = ref(database, "reviews")

      // Add the review to the database
      const newReviewRef = await push(reviewsRef, reviewData)
      console.log("Review submitted with ID:", newReviewRef.key)

      // Clear form
      setRating(0)
      setReview("")

      // Show success message
      Alert.alert("Review Submitted", "Thank you for your feedback!", [{ text: "OK" }])

      // Notify parent component if callback exists
      if (onReviewSubmitted) {
        onReviewSubmitted()
      }
    } catch (error) {
      console.error("Error submitting review:", error)
      Alert.alert("Error", "Failed to submit review. Please try again later.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <View style={[styles.container, isDarkmode && styles.darkContainer]}>
      <Text style={[styles.title, isDarkmode && styles.darkText]}>Rate this Minder</Text>

      <View style={styles.ratingContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => setRating(star)} style={styles.starButton}>
            <Ionicons
              name={rating >= star ? "star" : "star-outline"}
              size={36}
              color={rating >= star ? "#FFD700" : isDarkmode ? "#aaa" : "#ccc"}
            />
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.ratingText, isDarkmode && styles.darkText]}>
        {rating > 0 ? `${rating} ${rating === 1 ? "Star" : "Stars"}` : "Tap to rate"}
      </Text>

      <View style={[styles.inputContainer, isDarkmode && styles.darkInputContainer]}>
        <TextInput
          style={[styles.input, isDarkmode && styles.darkInput]}
          placeholder="Share your experience with this minder..."
          placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
          value={review}
          onChangeText={setReview}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
        />
      </View>

      <View style={[styles.nameContainer, isDarkmode && styles.darkInputContainer]}>
        <TextInput
          style={[styles.nameInput, isDarkmode && styles.darkInput]}
          placeholder="Your name (optional)"
          placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
          value={ownerName}
          onChangeText={setOwnerName}
        />
      </View>

      <TouchableOpacity
        style={[styles.submitButton, isSubmitting && styles.disabledButton]}
        onPress={handleSubmit}
        disabled={isSubmitting}
      >
        <Text style={styles.submitButtonText}>{isSubmitting ? "Submitting..." : "Submit Review"}</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 10,
    margin: 10,
  },
  darkContainer: {
    backgroundColor: "#333",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
    textAlign: "center",
  },
  darkText: {
    color: "#eee",
  },
  ratingContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  starButton: {
    marginHorizontal: 5,
  },
  ratingText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    marginBottom: 15,
  },
  darkInputContainer: {
    borderColor: "#666",
    backgroundColor: "#444",
  },
  input: {
    fontSize: 16,
    padding: 10,
    color: "#333",
  },
  darkInput: {
    color: "#eee",
  },
  nameContainer: {
    marginBottom: 15,
  },
  nameInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    color: "#333",
  },
  submitButton: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#aaa",
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
})

export default RateReview

