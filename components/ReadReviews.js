"use client"

import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native"
import { useState, useEffect } from "react"
import { useNavigation } from "@react-navigation/native"
import { app } from "../firebase/config"
import { getFirestore, collection, query, where, getDocs, orderBy } from "firebase/firestore"
import { useTheme } from "./ThemeContent"
import { Ionicons } from "@expo/vector-icons"

export default function ReadReviews({ route }) {
  const { minderId } = route.params || {}
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const { isDarkmode } = useTheme()
  const navigation = useNavigation()

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true)
        const db = getFirestore(app)
        const reviewsCollection = collection(db, "reviews")

        // Query reviews for this specific minder
        const q = query(reviewsCollection, where("minderId", "==", minderId || "all"), orderBy("createdAt", "desc"))

        const querySnapshot = await getDocs(q)
        const reviewsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))

        setReviews(reviewsData)
      } catch (error) {
        console.error("Error fetching reviews:", error)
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
          {item.createdAt?.toDate
            ? item.createdAt.toDate().toLocaleDateString()
            : new Date(item.createdAt?.seconds * 1000).toLocaleDateString()}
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
        <>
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
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: 16,
  },
  darkContainer: {
    backgroundColor: "#121212",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingTop: 40,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 16,
  },
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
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
    fontSize: 24,
    fontWeight: "bold",
    marginRight: 12,
  },
  starsContainer: {
    flexDirection: "row",
  },
  totalReviews: {
    fontSize: 14,
    color: "#666",
  },
  reviewsList: {
    paddingBottom: 20,
  },
  reviewCard: {
    backgroundColor: "#fff",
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
  },
  reviewDate: {
    color: "#666",
    fontSize: 14,
  },
  reviewText: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  darkText: {
    color: "#fff",
  },
  darkSubText: {
    color: "#aaa",
  },
})

