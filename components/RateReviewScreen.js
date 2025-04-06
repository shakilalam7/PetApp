"use client"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import RateReview from "./RateReview"
import { useNavigation } from "@react-navigation/native"
import { useTheme } from "./ThemeContent"
import { Ionicons } from "@expo/vector-icons"

const RateReviewScreen = ({ route }) => {
  const { minderId, minderName } = route.params || {}
  const navigation = useNavigation()
  const { isDarkmode } = useTheme()

  console.log("RateReviewScreen received minderId:", minderId)
  console.log("RateReviewScreen received minderName:", minderName)

  const handleReviewSubmitted = () => {
    console.log("Review submitted successfully, navigating back...")
    // Navigate back immediately after submission
    navigation.goBack()
  }

  return (
    <View style={[styles.container, isDarkmode && styles.darkContainer]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={isDarkmode ? "#fff" : "#000"} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Rate & Review</Text>
      </View>

      {minderName && <Text style={[styles.minderName, isDarkmode && styles.darkText]}>{minderName}</Text>}

      <RateReview minderId={minderId || "all"} onReviewSubmitted={handleReviewSubmitted} />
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
  minderName: {
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 16,
    textAlign: "center",
  },
  darkText: {
    color: "#fff",
  },
})

export default RateReviewScreen

