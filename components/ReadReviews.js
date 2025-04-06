"use client"

import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, SafeAreaView } from "react-native"
import { useState, useEffect } from "react"
import { useNavigation } from "@react-navigation/native"
import { getDatabase, ref, get } from "firebase/database"
import { useTheme } from "./ThemeContent"
import { Ionicons } from "@expo/vector-icons"
import { useAuth } from "./AuthContext"

export default function ReadReviews({ route }) {
  const { minderId } = route.params || {}
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const { isDarkmode } = useTheme()
  const navigation = useNavigation()
  const { currentUser } = useAuth()

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true)
        console.log("Fetching reviews for minderId:", minderId || "all")

        // Use Realtime Database instead of Firestore
        const database = getDatabase()
        if (!database) {
          throw new Error("Database not initialized")
        }

        // Reference to reviews in Realtime Database
        const reviewsRef = ref(database, "reviews")

        // Get all reviews
        const snapshot = await get(reviewsRef)

        if (snapshot.exists()) {
          const reviewsData = snapshot.val()
          const reviewsList = []

          // Convert object to array and filter by minderId if needed
          Object.keys(reviewsData).forEach((key) => {
            const review = reviewsData[key]
            if (!minderId || minderId === "all" || review.minderId === minderId) {
              reviewsList.push({
                id: key,
                ...review,
                // Convert timestamp to Date if needed
                createdAt: review.createdAt ? new Date(review.createdAt) : new Date(),
              })
            }
          })

          setReviews(reviewsList)
          console.log("Reviews loaded successfully:", reviewsList.length)
        } else {
          console.log("No reviews found")
          setReviews([])
        }
      } catch (error) {
        console.error("Error fetching reviews:", error)
        Alert.alert("Error", "Failed to load reviews: " + error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [minderId])

  const renderStars = (rating) => {
    return (
      <View style={styles.starsContainer}>
        {[...Array(5)].map((_, index) => (
          <Ionicons key={index} name="star" size={16} color={index < rating ? "#FFD700" : "#e0e0e0"} />
        ))}
      </View>
    )
  }

  const renderReviewItem = ({ item }) => (
    <View style={[styles.reviewCard, isDarkmode && styles.darkReviewCard]}>
      <View style={styles.reviewHeader}>
        <Text style={[styles.reviewerName, isDarkmode && styles.darkText]}>{item.ownerName || "Anonymous Owner"}</Text>
        <Text style={[styles.reviewDate, isDarkmode && styles.darkSubText]}>
          {item.createdAt instanceof Date ? item.createdAt.toLocaleDateString() : new Date().toLocaleDateString()}
        </Text>
      </View>

      {renderStars(item.rating)}

      <Text style={[styles.reviewText, isDarkmode && styles.darkText]}>{item.review}</Text>
    </View>
  )

  const calculateAverageRating = () => {
    if (reviews.length === 0) return 0
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0)
    return (sum / reviews.length).toFixed(1)
  }

  return (
    <SafeAreaView style={[styles.safeArea, isDarkmode && styles.darkSafeArea]}>
      <View style={[styles.container, isDarkmode && styles.darkContainer]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={isDarkmode ? "#fff" : "#000"} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Reviews</Text>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={[styles.loadingText, isDarkmode && styles.darkText]}>Loading reviews...</Text>
          </View>
        ) : (
          <View style={styles.contentContainer}>
            <View style={[styles.summaryCard, isDarkmode && styles.darkSummaryCard]}>
              <View style={styles.ratingContainer}>
                <Text style={[styles.averageRating, isDarkmode && styles.darkText]}>{calculateAverageRating()}</Text>
                {renderStars(Math.round(calculateAverageRating()))}
              </View>
              <Text style={[styles.totalReviews, isDarkmode && styles.darkSubText]}>
                Based on {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
              </Text>
            </View>

            {reviews.length > 0 ? (
              <FlatList
                data={reviews}
                renderItem={renderReviewItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.reviewsList}
              />
            ) : (
              <View style={styles.emptyContainer}>
                <Text style={[styles.emptyText, isDarkmode && styles.darkText]}>No reviews yet for this minder</Text>
              </View>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#333",
  },
  darkSafeArea: {
    backgroundColor: "#121212",
  },
  container: {
    flex: 1,
    backgroundColor: "#333",
    paddingHorizontal: 16,
  },
  darkContainer: {
    backgroundColor: "#121212",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 15,
    marginBottom: 10,
  },
  backButton: {
    padding: 8,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },
  contentContainer: {
    flex: 1,
    paddingTop: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 50,
  },
  loadingText: {
    fontSize: 16,
    color: "#fff",
  },
  summaryCard: {
    backgroundColor: "#444",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  darkSummaryCard: {
    backgroundColor: "#333",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  averageRating: {
    fontSize: 28,
    fontWeight: "bold",
    marginRight: 12,
    color: "#fff",
  },
  starsContainer: {
    flexDirection: "row",
  },
  totalReviews: {
    fontSize: 14,
    color: "#aaa",
  },
  reviewsList: {
    paddingBottom: 20,
  },
  reviewCard: {
    backgroundColor: "#444",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  darkReviewCard: {
    backgroundColor: "#333",
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  reviewerName: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#fff",
  },
  reviewDate: {
    color: "#aaa",
    fontSize: 14,
  },
  reviewText: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: "#fff",
  },
  darkText: {
    color: "#fff",
  },
  darkSubText: {
    color: "#aaa",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: "#aaa",
    textAlign: "center",
  },
})



