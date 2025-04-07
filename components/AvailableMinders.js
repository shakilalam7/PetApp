"use client"

import { useState, useEffect } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  FlatList,
  Dimensions,
  ActivityIndicator,
  Modal,
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import MapView, { Marker, Callout } from "react-native-maps"
import { getDatabase, ref, get } from "firebase/database"
import { useAuth } from "./AuthContext"

const { width, height } = Dimensions.get("window")

// Default region (can be adjusted based on user's location)
const defaultRegion = {
  latitude: 51.5074,
  longitude: -0.1278, // London coordinates
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
}

// Define city regions with their boundaries
const cityRegions = [
  {
    name: "All Cities",
    coordinates: defaultRegion,
    bounds: null, // No bounds for "All Cities"
  },
  {
    name: "London",
    coordinates: { latitude: 51.5074, longitude: -0.1278, latitudeDelta: 0.1, longitudeDelta: 0.1 },
    bounds: {
      minLat: 51.38,
      maxLat: 51.67,
      minLng: -0.35,
      maxLng: 0.05,
    },
  },
  {
    name: "Manchester",
    coordinates: { latitude: 53.4808, longitude: -2.2426, latitudeDelta: 0.05, longitudeDelta: 0.05 },
    bounds: {
      minLat: 53.35,
      maxLat: 53.55,
      minLng: -2.35,
      maxLng: -2.15,
    },
  },
  {
    name: "Birmingham",
    coordinates: { latitude: 52.4862, longitude: -1.8904, latitudeDelta: 0.05, longitudeDelta: 0.05 },
    bounds: {
      minLat: 52.38,
      maxLat: 52.58,
      minLng: -2.0,
      maxLng: -1.75,
    },
  },
  {
    name: "Liverpool",
    coordinates: { latitude: 53.4084, longitude: -2.9916, latitudeDelta: 0.05, longitudeDelta: 0.05 },
    bounds: {
      minLat: 53.3,
      maxLat: 53.5,
      minLng: -3.1,
      maxLng: -2.85,
    },
  },
  {
    name: "Edinburgh",
    coordinates: { latitude: 55.9533, longitude: -3.1883, latitudeDelta: 0.05, longitudeDelta: 0.05 },
    bounds: {
      minLat: 55.85,
      maxLat: 56.05,
      minLng: -3.3,
      maxLng: -3.05,
    },
  },
  {
    name: "Glasgow",
    coordinates: { latitude: 55.8642, longitude: -4.2518, latitudeDelta: 0.05, longitudeDelta: 0.05 },
    bounds: {
      minLat: 55.75,
      maxLat: 55.95,
      minLng: -4.4,
      maxLng: -4.1,
    },
  },
  {
    name: "Bristol",
    coordinates: { latitude: 51.4545, longitude: -2.5879, latitudeDelta: 0.05, longitudeDelta: 0.05 },
    bounds: {
      minLat: 51.35,
      maxLat: 51.55,
      minLng: -2.7,
      maxLng: -2.45,
    },
  },
  {
    name: "Leeds",
    coordinates: { latitude: 53.8008, longitude: -1.5491, latitudeDelta: 0.05, longitudeDelta: 0.05 },
    bounds: {
      minLat: 53.7,
      maxLat: 53.9,
      minLng: -1.65,
      maxLng: -1.4,
    },
  },
]

export default function AvailableMinders({ route }) {
  const navigation = useNavigation()
  const { currentUser } = useAuth()
  const [minderData, setMinderData] = useState([])
  const [filteredMinderData, setFilteredMinderData] = useState([])
  const [viewMode, setViewMode] = useState("map") // "map" or "list"
  const [selectedMinder, setSelectedMinder] = useState(null)
  const [region, setRegion] = useState(defaultRegion)
  const [loading, setLoading] = useState(true)
  const { onSelectedMinder } = route.params || {}

  // Add a state for region filtering
  const [selectedRegion, setSelectedRegion] = useState(cityRegions[0]) // Default to "All Cities"
  const [regionModalVisible, setRegionModalVisible] = useState(false)

  // Fetch minders from Firebase
  useEffect(() => {
    const fetchMinders = async () => {
      setLoading(true)

      // Check if user is authenticated
      if (!currentUser) {
        console.error("No authenticated user found")
        Alert.alert("Authentication Error", "Please log in to view available minders.")
        setLoading(false)
        return
      }

      try {
        const database = getDatabase()

        // First, fetch all reviews to calculate accurate ratings
        const reviewsRef = ref(database, "reviews")
        const reviewsSnapshot = await get(reviewsRef)

        // Create a map of minder IDs to their reviews
        const minderReviews = {}

        if (reviewsSnapshot.exists()) {
          const reviewsData = reviewsSnapshot.val()

          // Process all reviews
          Object.keys(reviewsData).forEach((reviewId) => {
            const review = reviewsData[reviewId]
            const minderId = review.minderId

            if (!minderReviews[minderId]) {
              minderReviews[minderId] = {
                totalRating: 0,
                count: 0,
                reviews: [],
              }
            }

            minderReviews[minderId].totalRating += review.rating
            minderReviews[minderId].count += 1
            minderReviews[minderId].reviews.push(review)
          })

          console.log("Processed reviews for minders:", Object.keys(minderReviews).length)
        }

        // Now fetch users data
        const usersRef = ref(database, "users")
        const snapshot = await get(usersRef)

        if (snapshot.exists()) {
          const usersData = snapshot.val()
          const mindersArray = []

          // Process all users
          Object.keys(usersData).forEach((userId) => {
            const userData = usersData[userId]

            // Check if user has location data, hourlyRate, and has enabled location sharing
            if (userData.location && userData.hourlyRate && userData.locationSharingEnabled !== false) {
              // undefined or true is OK

              console.log("Found potential minder:", userData.username || "Unknown", "Type:", userData.userType)

              // Get review data for this minder
              const reviewData = minderReviews[userId] || { totalRating: 0, count: 0 }
              const rating = reviewData.count > 0 ? reviewData.totalRating / reviewData.count : 0
              const reviewCount = reviewData.count || 0

              // Format rating to one decimal place if needed
              const formattedRating = rating === 0 ? 0 : Number.parseFloat(rating.toFixed(1))

              // Create a minder object with required fields
              const minder = {
                id: userId,
                name: userData.username || "Unknown Minder",
                image: require("../assets/image/minder.png"), // Default image
                price: userData.hourlyRate ? `£${userData.hourlyRate}/hr` : "Price not set",
                description: userData.bio || "No description available",
                liked: false,
                rating: formattedRating,
                review: reviewCount,
                coordinate: userData.location
                  ? {
                      latitude: userData.location.latitude,
                      longitude: userData.location.longitude,
                    }
                  : {
                      // Default to a random position near London if no location
                      latitude: 51.5074 + (Math.random() * 0.02 - 0.01),
                      longitude: -0.1278 + (Math.random() * 0.02 - 0.01),
                    },
              }
              mindersArray.push(minder)
            }
          })

          console.log(`Found ${mindersArray.length} minders with location data`)
          setMinderData(mindersArray)
          setFilteredMinderData(mindersArray) // Initially show all minders

          // If we have minders, center the map on the first one
          if (mindersArray.length > 0) {
            setRegion({
              latitude: mindersArray[0].coordinate.latitude,
              longitude: mindersArray[0].coordinate.longitude,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            })
          }
        } else {
          console.log("No users found in database")
          setMinderData([])
          setFilteredMinderData([])
        }
        setLoading(false)
      } catch (error) {
        console.error("Error fetching minders:", error)
        Alert.alert("Error", "Failed to load minders. Please try again.")
        setLoading(false)
      }
    }

    fetchMinders()
  }, [currentUser])

  // Function to check if a coordinate is within the bounds of a region
  const isWithinRegionBounds = (coordinate, bounds) => {
    if (!bounds) return true // If no bounds (All Cities), return true

    const { latitude, longitude } = coordinate
    const { minLat, maxLat, minLng, maxLng } = bounds

    return latitude >= minLat && latitude <= maxLat && longitude >= minLng && longitude <= maxLng
  }

  // Add a function to handle region selection and filter minders
  const handleRegionSelect = (region) => {
    setSelectedRegion(region)
    setRegionModalVisible(false)

    // Set the map region
    setRegion(region.coordinates)

    // Filter minders based on the selected region
    if (region.name === "All Cities") {
      // If "All Cities" is selected, show all minders
      setFilteredMinderData(minderData)
    } else {
      // Otherwise, filter minders to those within the region bounds
      const filtered = minderData.filter((minder) => isWithinRegionBounds(minder.coordinate, region.bounds))
      setFilteredMinderData(filtered)

      // If no minders in this region, show an alert
      if (filtered.length === 0) {
        Alert.alert(
          "No Minders Found",
          `There are currently no minders available in ${region.name}. Try another city or check back later.`,
          [{ text: "OK" }],
        )
      }
    }

    // Clear selected minder when changing regions
    setSelectedMinder(null)
  }

  // Handle selecting a minder
  const handleSelectedMinder = (minder) => {
    console.log("Selected minder in AvailableMinders:", minder.name, minder.id)

    // Call the callback function with the minder data
    if (onSelectedMinder) {
      onSelectedMinder(minder.name, minder.id)
      console.log("Called onSelectedMinder callback with:", minder.name, minder.id)
    } else {
      console.warn("No onSelectedMinder callback provided")
    }

    // Navigate directly to BookingScreen instead of using goBack
    // This ensures we go to the right screen regardless of navigation history
    navigation.navigate("BookingScreen", {
      selectedMinderName: minder.name,
      selectedMinderId: minder.id,
    })
  }

  // Function to handle liking a minder
  const toggleLike = (id) => {
    // Update both the full list and filtered list
    const updatedMinders = minderData.map((minder) => (minder.id === id ? { ...minder, liked: !minder.liked } : minder))
    setMinderData(updatedMinders)

    const updatedFiltered = filteredMinderData.map((minder) =>
      minder.id === id ? { ...minder, liked: !minder.liked } : minder,
    )
    setFilteredMinderData(updatedFiltered)
  }

  const renderMinderCard = ({ item }) => (
    <TouchableOpacity onPress={() => handleSelectedMinder(item)} activeOpacity={0.9}>
      <LinearGradient
        colors={["#FFFFFF", "#F8FAFC"]}
        style={styles.cardContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Image source={item.image} style={styles.avartars} />

        <View style={styles.textContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.name}>{item.name}</Text>
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation()
                toggleLike(item.id)
              }}
              style={styles.heartButton}
            >
              <Ionicons
                name={item.liked ? "heart" : "heart-outline"}
                size={22}
                color={item.liked ? "#EF4444" : "#CBD5E0"}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color="#F59E0B" />
            <Text style={styles.ratingText}>
              {item.rating} ({item.review} reviews)
            </Text>
          </View>
          <Text style={styles.price}>{item.price}</Text>
          <Text style={styles.description}>{item.description}</Text>

          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.reviewButton}
              onPress={(e) => {
                e.stopPropagation()
                navigation.navigate("ReadReviews", { minderId: item.id })
              }}
            >
              <Text style={styles.reviewButtonText}>View Reviews</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.addreviewButton}
              onPress={(e) => {
                e.stopPropagation()
                navigation.navigate("ReadReviews", { minderId: item.id })
              }}
            >
              <Text style={styles.reviewButtonText}>Add Reviews</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  )

  // Render minder info in map callout
  const renderMinderCallout = (minder) => (
    <View style={styles.calloutContainer}>
      <Text style={styles.calloutName}>{minder.name}</Text>
      <Text style={styles.calloutPrice}>{minder.price}</Text>
      <Text style={styles.calloutRating}>
        ★ {minder.rating} ({minder.review} reviews)
      </Text>
    </View>
  )

  // Render loading indicator
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1E90FF" />
        <Text style={styles.loadingText}>Loading minders...</Text>
      </View>
    )
  }

  // Render empty state if no minders found
  if (minderData.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <View style={styles.f_arrow}>
              <Ionicons name="arrow-back" size={24} color="black" />
            </View>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Available Minders</Text>
        </View>

        <View style={styles.emptyContainer}>
          <Ionicons name="search" size={50} color="#CBD5E0" />
          <Text style={styles.emptyText}>No minders available</Text>
          <Text style={styles.emptySubtext}>Check back later for available pet minders</Text>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={styles.f_arrow}>
            <Ionicons name="arrow-back" size={24} color="black" />
          </View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Available Minders</Text>
      </View>

      {/* View mode toggle */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.toggleButton, viewMode === "map" && styles.toggleButtonActive]}
          onPress={() => setViewMode("map")}
        >
          <Ionicons name="map" size={20} color={viewMode === "map" ? "#FFFFFF" : "#1E293B"} />
          <Text style={[styles.toggleText, viewMode === "map" && styles.toggleTextActive]}>Map</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.toggleButton, viewMode === "list" && styles.toggleButtonActive]}
          onPress={() => setViewMode("list")}
        >
          <Ionicons name="list" size={20} color={viewMode === "list" ? "#FFFFFF" : "#1E293B"} />
          <Text style={[styles.toggleText, viewMode === "list" && styles.toggleTextActive]}>List</Text>
        </TouchableOpacity>
      </View>

      {/* City filter button */}
      <View style={styles.filterContainer}>
        <TouchableOpacity style={[styles.filterButton]} onPress={() => setRegionModalVisible(true)}>
          <Ionicons name="location" size={18} color="#1E293B" />
          <Text style={styles.filterText}>{selectedRegion ? selectedRegion.name : "Filter by City"}</Text>
          <Ionicons name="chevron-down" size={18} color="#1E293B" />
        </TouchableOpacity>

        {/* Show count of filtered minders */}
        {selectedRegion && selectedRegion.name !== "All Cities" && (
          <Text style={styles.filterCount}>
            {filteredMinderData.length} minder{filteredMinderData.length !== 1 ? "s" : ""} in {selectedRegion.name}
          </Text>
        )}
      </View>

      {viewMode === "map" ? (
        <View style={styles.mapContainer}>
          <MapView style={styles.map} initialRegion={region} region={region} showsUserLocation={true}>
            {filteredMinderData.map((minder) => (
              <Marker
                key={minder.id}
                coordinate={minder.coordinate}
                title={minder.name}
                description={minder.price}
                onPress={() => setSelectedMinder(minder)}
              >
                <View style={styles.markerContainer}>
                  <Image source={minder.image} style={styles.markerImage} />
                </View>
                <Callout tooltip onPress={() => handleSelectedMinder(minder)}>
                  {renderMinderCallout(minder)}
                </Callout>
              </Marker>
            ))}
          </MapView>

          {/* Selected minder card at bottom of map */}
          {selectedMinder && (
            <View style={styles.selectedMinderContainer}>
              <LinearGradient
                colors={["#FFFFFF", "#F8FAFC"]}
                style={styles.selectedMinderCard}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Image source={selectedMinder.image} style={styles.selectedMinderImage} />
                <View style={styles.selectedMinderInfo}>
                  <Text style={styles.selectedMinderName}>{selectedMinder.name}</Text>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={16} color="#F59E0B" />
                    <Text style={styles.ratingText}>
                      {selectedMinder.rating} ({selectedMinder.review} reviews)
                    </Text>
                  </View>
                  <Text style={styles.selectedMinderPrice}>{selectedMinder.price}</Text>
                </View>
                <TouchableOpacity style={styles.bookButton} onPress={() => handleSelectedMinder(selectedMinder)}>
                  <Text style={styles.bookButtonText}>Book</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          )}
        </View>
      ) : (
        <FlatList
          data={filteredMinderData}
          keyExtractor={(item) => item.id}
          renderItem={renderMinderCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <View style={styles.emptyListContainer}>
              <Ionicons name="search" size={50} color="#CBD5E0" />
              <Text style={styles.emptyText}>No minders in this city</Text>
              <Text style={styles.emptySubtext}>Try selecting a different city</Text>
            </View>
          )}
        />
      )}

      {/* City Filter Modal */}
      <Modal
        visible={regionModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setRegionModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.regionModalContainer]}>
            <Text style={[styles.modalTitle]}>Select City</Text>

            <FlatList
              data={cityRegions}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.regionItem, selectedRegion?.name === item.name && styles.selectedRegionItem]}
                  onPress={() => handleRegionSelect(item)}
                >
                  <Text style={[styles.regionText, selectedRegion?.name === item.name && styles.selectedRegionText]}>
                    {item.name}
                  </Text>
                  {selectedRegion?.name === item.name && <Ionicons name="checkmark" size={20} color="#1E90FF" />}
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity style={styles.closeButton} onPress={() => setRegionModalVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8fa",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f8fa",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#64748B",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyListContainer: {
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#64748B",
    marginTop: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 5,
  },
  backButton: {
    marginBottom: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingTop: 50,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F7",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1E293B",
    left: 100,
  },
  toggleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    padding: 10,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F7",
  },
  toggleButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginHorizontal: 5,
    backgroundColor: "#F1F5F9",
  },
  toggleButtonActive: {
    backgroundColor: "#1E90FF",
  },
  toggleText: {
    marginLeft: 5,
    fontSize: 14,
    fontWeight: "500",
    color: "#1E293B",
  },
  toggleTextActive: {
    color: "#FFFFFF",
  },
  mapContainer: {
    flex: 1,
    position: "relative",
  },
  map: {
    width: "100%",
    height: "100%",
  },
  markerContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 3,
    borderWidth: 2,
    borderColor: "#1E90FF",
  },
  markerImage: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  calloutContainer: {
    width: 150,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  calloutName: {
    fontWeight: "bold",
    fontSize: 14,
  },
  calloutPrice: {
    color: "#1E90FF",
    fontWeight: "600",
    marginTop: 3,
  },
  calloutRating: {
    color: "#F59E0B",
    marginTop: 3,
  },
  selectedMinderContainer: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
  selectedMinderCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedMinderImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  selectedMinderInfo: {
    flex: 1,
    marginLeft: 15,
  },
  selectedMinderName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
  },
  selectedMinderPrice: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E90FF",
    marginTop: 3,
  },
  bookButton: {
    backgroundColor: "#1E90FF",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  bookButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  listContent: {
    padding: 16,
  },
  cardContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  avartars: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    backgroundColor: "#E9D5FF",
  },
  textContainer: {
    flex: 1,
    marginLeft: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E293B",
  },
  heartButton: {
    padding: 8,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    color: "#1E90FF",
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E90FF",
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#64748B",
    marginTop: 4,
    lineHeight: 20,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  reviewButton: {
    backgroundColor: "#EDE9FE",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  reviewButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#7C3AED",
  },
  addreviewButton: {
    backgroundColor: "#EDE9FE",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginTop: -1,
  },
  f_arrow: {
    top: 9,
  },
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F7",
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#F1F5F9",
    borderRadius: 8,
  },
  filterText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#1E293B",
  },
  filterCount: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  regionModalContainer: {
    width: "90%",
    maxHeight: "80%",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#1E293B",
  },
  regionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F7",
  },
  selectedRegionItem: {
    backgroundColor: "#F0F9FF",
  },
  regionText: {
    fontSize: 16,
    color: "#1E293B",
  },
  selectedRegionText: {
    fontWeight: "bold",
    color: "#1E90FF",
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: "#1E90FF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "center",
  },
  closeButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
})

