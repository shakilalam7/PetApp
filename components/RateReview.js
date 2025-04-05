"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native"
import { app } from "../firebase/config"
import { getFirestore, collection, addDoc } from "firebase/firestore"
import { getAuth } from "firebase/auth"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"

const RateReview = ({ minderId, onReviewSubmitted }) => {
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState("")
  const [ownerName, setOwnerName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { isDarkmode } = useTheme()
  const db = getFirestore(app)
  const auth = getAuth(app)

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

    if (!minderId) {
      Alert.alert("Error", "Minder information is missing.")
      return
    }

    try {
      setIsSubmitting(true)

      const reviewData = {
        minderId,
        rating,
        review: review.trim(),
        ownerName: ownerName || "Anonymous",
        ownerId: auth.currentUser?.uid || "anonymous",
        createdAt: new Date(),
      }

      const docRef = await addDoc(collection(db, "reviews"), reviewData)

      console.log("Review submitted with ID: ", docRef.id)

      // Clear form
      setRating(0)
      setReview("")

      // Notify parent component if callback exists
      if (onReviewSubmitted) {
        onReviewSubmitted()
      }

      Alert.alert("Review Submitted", "Thank you for your feedback!", [{ text: "OK" }])
    } catch (error) {
      console.error("Error submitting review: ", error)
      Alert.alert("Error", "Failed to submit review. Please try again.")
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
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  darkContainer: {
    backgroundColor: "#333",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  ratingContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 8,
  },
  starButton: {
    padding: 8,
  },
  ratingText: {
    textAlign: "center",
    marginBottom: 20,
    fontSize: 16,
  },
  inputContainer: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    marginBottom: 16,
    padding: 4,
  },
  darkInputContainer: {
    backgroundColor: "#444",
  },
  input: {
    padding: 12,
    fontSize: 16,
    minHeight: 120,
  },
  darkInput: {
    color: "#fff",
  },
  nameContainer: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    marginBottom: 24,
  },
  nameInput: {
    padding: 12,
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: "#1E90FF",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#999",
  },
  submitButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  darkText: {
    color: "#fff",
  },
})

export default RateReview



