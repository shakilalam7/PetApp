"use client"

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native"
import { useState } from "react"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import * as ImagePicker from "expo-image-picker"
import { useAuth } from "./AuthContext"
import { getDatabase, ref, push } from "firebase/database"

export default function AddPet() {
  const navigation = useNavigation()
  const { isDarkmode } = useTheme()
  const { currentUser } = useAuth()
  const [petName, setPetName] = useState("")
  const [petImage, setPetImage] = useState(null)
  const [petAge, setPetAge] = useState("")
  const [petDescription, setPetDescription] = useState("")
  const [petWeight, setPetWeight] = useState("")
  const [petGender, setPetGender] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Function to pick an image from the gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    })

    if (!result.canceled) {
      setPetImage(result.assets[0].uri)
    }
  }

  // Function to handle pet addition
  const handleAddPet = async () => {
    // Validate required fields
    if (!petName) {
      Alert.alert("Error", "Please enter a pet name")
      return
    }

    if (!currentUser) {
      Alert.alert("Error", "You must be logged in to add a pet")
      return
    }

    try {
      setIsSubmitting(true)

      const database = getDatabase()
      const userPetsRef = ref(database, `users/${currentUser.uid}/pets`)

      // Create pet data object with consistent naming
      const petData = {
        petName: petName,
        petAge: petAge,
        petDescription: petDescription || `${petName} is a wonderful pet.`,
        petWeight: petWeight,
        petGender: petGender,
        petImage: petImage,
        createdAt: new Date().toISOString(),
      }

      // Add pet to database
      const newPetRef = await push(userPetsRef, petData)

      Alert.alert(
        "Success",
        `${petName} has been added to your pets!`,
        [
          {
            text: "OK",
            onPress: () => navigation.goBack(),
          },
        ]
      )
    } catch (error) {
      console.error("Error adding pet:", error)
      Alert.alert("Error", "Failed to add pet. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <ScrollView style={[styles.container, isDarkmode && styles.darkmodeContainer]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Add New Pet</Text>
      </View>

      {/* Pet image picker */}
      <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
        {petImage ? (
          <Image source={{ uri: petImage }} style={styles.petImage} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Ionicons name="camera-outline" size={40} color="gray" />
            <Text style={styles.imageText}>Upload Image</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Pet information form */}
      <View style={styles.formContainer}>
        <View style={[styles.inputContainer, isDarkmode && styles.darkInputContainer]}>
          <Ionicons name="paw-outline" size={20} color={isDarkmode ? "white" : "gray"} />
          <TextInput
            style={[styles.input, isDarkmode && styles.darkText]}
            placeholder="Pet Name"
            placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
            value={petName}
            onChangeText={setPetName}
          />
        </View>

        <View style={[styles.inputContainer, isDarkmode && styles.darkInputContainer]}>
          <Ionicons name="calendar-outline" size={20} color={isDarkmode ? "white" : "gray"} />
          <TextInput
            style={[styles.input, isDarkmode && styles.darkText]}
            placeholder="Pet Age (e.g., 2 years)"
            placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
            value={petAge}
            onChangeText={setPetAge}
          />
        </View>

        <View style={[styles.inputContainer, isDarkmode && styles.darkInputContainer]}>
          <Ionicons name="scale-outline" size={20} color={isDarkmode ? "white" : "gray"} />
          <TextInput
            style={[styles.input, isDarkmode && styles.darkText]}
            placeholder="Pet Weight (e.g., 10 kg)"
            placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
            value={petWeight}
            onChangeText={setPetWeight}
          />
        </View>

        <View style={[styles.inputContainer, isDarkmode && styles.darkInputContainer]}>
          <Ionicons name="male-female-outline" size={20} color={isDarkmode ? "white" : "gray"} />
          <TextInput
            style={[styles.input, isDarkmode && styles.darkText]}
            placeholder="Pet Gender (Male/Female)"
            placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
            value={petGender}
            onChangeText={setPetGender}
          />
        </View>

        <View style={[styles.descriptionContainer, isDarkmode && styles.darkInputContainer]}>
          <TextInput
            style={[styles.descriptionInput, isDarkmode && styles.darkText]}
            placeholder="Description of your pet"
            placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
            multiline
            numberOfLines={4}
            value={petDescription}
            onChangeText={setPetDescription}
          />
        </View>

        {/* Submit button */}
        <TouchableOpacity style={styles.addButton} onPress={handleAddPet} disabled={isSubmitting}>
          {isSubmitting ? (
            <ActivityIndicator color="white" size="small" />
          ) : (
            <Text style={styles.addButtonText}>Add Pet</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: 20,
  },
  darkmodeContainer: {
    backgroundColor: "#121212",
  },
  darkText: {
    color: "white",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
    marginTop: 30,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 20,
  },
  imagePicker: {
    alignSelf: "center",
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: "#1E90FF",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  petImage: {
    width: "100%",
    height: "100%",
    borderRadius: 75,
  },
  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  imageText: {
    marginTop: 10,
    color: "gray",
  },
  formContainer: {
    width: "100%",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  darkInputContainer: {
    backgroundColor: "#333",
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },
  descriptionContainer: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  descriptionInput: {
    fontSize: 16,
    color: "#333",
    textAlignVertical: "top",
    minHeight: 100,
  },
  addButton: {
    backgroundColor: "#1E90FF",
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 10,
  },
  addButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
})
