"use client"

import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from "react-native"
import { useState, useEffect } from "react"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import { LinearGradient } from "expo-linear-gradient"
import { getDatabase, ref, remove } from "firebase/database"
import { useAuth } from "./AuthContext"

export default function PetDetails({ route }) {
  const navigation = useNavigation()
  const { isDarkmode } = useTheme()
  const { currentUser } = useAuth()
  const [isDeleting, setIsDeleting] = useState(false)

  // Get pet data from route params
  const { petId, petName, petImage, petAge, petWeight, petGender, petDescription } = route.params || {}

  const handleDeletePet = () => {
    Alert.alert(
      "Delete Pet",
      `Are you sure you want to delete ${petName}?`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: confirmDeletePet
        }
      ]
    )
  }

  const confirmDeletePet = async () => {
    if (!currentUser || !petId) {
      Alert.alert("Error", "Unable to delete pet. Missing information.")
      return
    }

    try {
      setIsDeleting(true)
      const database = getDatabase()
      const petRef = ref(database, `users/${currentUser.uid}/pets/${petId}`)
      
      await remove(petRef)
      
      Alert.alert(
        "Success",
        `${petName} has been deleted.`,
        [
          {
            text: "OK",
            onPress: () => navigation.goBack()
          }
        ]
      )
    } catch (error) {
      console.error("Error deleting pet:", error)
      Alert.alert("Error", "Failed to delete pet. Please try again.")
    } finally {
      setIsDeleting(false)
    }
  }

  const handleBookAppointment = () => {
    navigation.navigate("BookingScreen", { selectedPet: { id: petId, name: petName, image: petImage } })
  }

  return (
    <View style={[styles.container, isDarkmode && styles.darkContainer]}>
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleDeletePet} style={styles.deleteButton} disabled={isDeleting}>
          {isDeleting ? (
            <ActivityIndicator size="small" color="#FF3B30" />
          ) : (
            <Ionicons name="trash-outline" size={24} color="#FF3B30" />
          )}
        </TouchableOpacity>
      </View>

      {/* Pet image */}
      <View style={styles.imageContainer}>
        <Image 
          source={typeof petImage === 'string' ? { uri: petImage } : petImage} 
          style={styles.petImage} 
          defaultSource={require("../assets/image/cute_dog.png")}
        />
      </View>

      {/* Pet name */}
      <Text style={[styles.petName, isDarkmode && styles.darkText]}>{petName}</Text>

      {/* Pet details */}
      <View style={styles.detailsContainer}>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Age</Text>
          <Text style={styles.detailValue}>{petAge || "N/A"}</Text>
        </View>

        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Weight</Text>
          <Text style={styles.detailValue}>{petWeight || "N/A"}</Text>
        </View>

        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Sex</Text>
          <Text style={styles.detailValue}>{petGender || "N/A"}</Text>
        </View>
      </View>

      {/* About section */}
      <View style={styles.aboutSection}>
        <Text style={[styles.aboutTitle, isDarkmode && styles.darkText]}>About {petName}</Text>
        <Text style={[styles.aboutText, isDarkmode && styles.darkTextSecondary]}>
          {petDescription || `No description available for ${petName}.`}
        </Text>
      </View>

      {/* Book appointment button */}
      <TouchableOpacity style={styles.bookButton} onPress={handleBookAppointment}>
        <LinearGradient
          colors={["#1E90FF", "#0066CC"]}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Text style={styles.bookButtonText}>Book an Appointment</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
  },
  darkContainer: {
    backgroundColor: "#121212",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  deleteButton: {
    padding: 8,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  petImage: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: "#1E90FF",
  },
  petName: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  darkText: {
    color: "#FFFFFF",
  },
  darkTextSecondary: {
    color: "#CCCCCC",
  },
  detailsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  detailBox: {
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    padding: 15,
    width: "30%",
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 5,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  aboutSection: {
    marginBottom: 30,
  },
  aboutTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  aboutText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#666",
  },
  bookButton: {
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 10,
  },
  gradient: {
    paddingVertical: 16,
    alignItems: "center",
  },
  bookButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
})
