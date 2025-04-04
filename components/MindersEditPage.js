"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert,ScrollView } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { auth, database } from "../firebase/config"
import { ref, get, update } from "firebase/database"
import { useTheme } from "./ThemeContent"
import { useAuth } from "./AuthContext" // Updated path
import * as ImagePicker from 'expo-image-picker';

export default function MindersEditProfile() {
  const navigation = useNavigation()
  const { isDarkmode } = useTheme()
  const { currentUser } = useAuth()
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [address, setAddress] = useState("")
  const [bio, setBio] = useState("")
  const [loading, setLoading] = useState(false)

  const[services, setServices] = useState({
    DogWalking: false,
    PetSitting: false,
    Grooming:false,
    Training: false,
  });

  const toggleService = (service) => {
    setServices((prevServices) =>({
        ...prevServices, [service]: !prevServices[service],
    }));
  };


  //function to get the change an image
  const pickImage = async() => {
    let result = await ImagePicker.launchImageLibraryAsync({
  
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4,3],
      quality: 1,
    });
  
    if (!result.canceled) {
      setProfileImage({uri: result.assets[0].uri});
    }
  };
  

  // Check authentication
  useEffect(() => {
    if (!currentUser) {
      Alert.alert("Authentication Required", "You need to be logged in to edit your profile.", [
        { text: "OK", onPress: () => navigation.replace("Login") },
      ])
    }
  }, [currentUser, navigation])

  useEffect(() => {
    // Fetch user data when component mounts
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser
        if (user) {
          const userSnapshot = await get(ref(database, `users/${user.uid}`))
          if (userSnapshot.exists()) {
            const userData = userSnapshot.val()
            setFirstName(userData.firstName || "")
            setLastName(userData.lastName || "")
            setPhoneNumber(userData.phoneNumber || "")
            setAddress(userData.address || "")
            setBio(userData.bio || "")
          } else {
            // Use default values if no data exists
            setFirstName("John")
            setLastName("Doe")
            setPhoneNumber("123-456-7890")
            setAddress("123 Main St")
            setBio("Pet lover and outdoor enthusiast")
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error)
        Alert.alert("Error", "Failed to load profile data")
      }
    }

    fetchUserData()
  }, [])

  const handleSaveProfile = async () => {
    setLoading(true)
    try {
      const user = auth.currentUser
      if (!user) {
        Alert.alert("Error", "You must be logged in to update your profile")
        return
      }

      // Update user profile in Realtime Database
      await update(ref(database, `users/${user.uid}`), {
        firstName,
        lastName,
        phoneNumber,
        address,
        bio,
        updatedAt: new Date().toISOString(),
      })

      Alert.alert("Success", "Profile updated successfully")
      navigation.goBack()
    } catch (error) {
      Alert.alert("Error", error.message)
    } finally {
      setLoading(false)
    }
  }

  return (

    <ScrollView>
    <View style={[styles.container, isDarkmode && styles.darkContainer]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Edit Profile</Text>
        <View style={{ width: 24 }} />
      </View>

    
      <View style={styles.profileImageContainer}>
        <Image source={require("../assets/image/cute_cartoon.jpg")} style={styles.profileImage} />
        <TouchableOpacity onPress = {pickImage}style={styles.changePhotoButton}>
          <Text style={styles.changePhotoText}>Change Photo</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDarkmode && styles.darkText]}>First Name</Text>
          <TextInput
            style={[styles.input, isDarkmode && styles.darkInput]}
            value={firstName}
            onChangeText={setFirstName}
            placeholder="First Name"
            placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDarkmode && styles.darkText]}>Last Name</Text>
          <TextInput
            style={[styles.input, isDarkmode && styles.darkInput]}
            value={lastName}
            onChangeText={setLastName}
            placeholder="Last Name"
            placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDarkmode && styles.darkText]}>Phone Number</Text>
          <TextInput
            style={[styles.input, isDarkmode && styles.darkInput]}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="Phone Number"
            placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDarkmode && styles.darkText]}>Address</Text>
          <TextInput
            style={[styles.input, isDarkmode && styles.darkInput]}
            value={address}
            onChangeText={setAddress}
            placeholder="Address"
            placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
          />
        </View>

        <View style={styles.formContainer}>
            <View style={styles.inputCheck}>
            <Text style={[styles.labels, isDarkmode && styles.darkText]}>Services</Text>
            {Object.keys(services).map((service) =>
            <TouchableOpacity key= {service} onPress={() => toggleService(service)} style={styles.serviceOption}>
                <Text style={[styles.serviceText,isDarkmode && styles.darkText ]}>
                    {services[service] ? "✅" : "⬜️"} {service.trim()}
                </Text>
            </TouchableOpacity>)}
            </View>

        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isDarkmode && styles.darkText]}>Bio</Text>
          <TextInput
            style={[styles.bioInput, isDarkmode && styles.darkInput]}
            value={bio}
            onChangeText={setBio}
            placeholder="Tell us about yourself..."
            placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile} disabled={loading}>
          <Text style={styles.saveButtonText}>{loading ? "Saving..." : "Save Changes"}</Text>
        </TouchableOpacity>
      </View>
    </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  darkContainer: {
    backgroundColor: "#121212",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 80,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  darkText: {
    color: "white",
  },
  profileImageContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#1E90FF"
    // borderColor: "#A855F7",
  },
  changePhotoButton: {
    marginTop: 10,
  },
  changePhotoText: {
    color: "#1E90FF",
    fontWeight: "bold",
  },
  formContainer: {
    paddingHorizontal: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500",
  },

  labels: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500",
    right: 18
  },
  input: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  serviceOption:{
    padding:10,
    borderWidth:1,
    borderColor:'#ddd',
    marginBottom: 18,
    borderRadius: 8,
    right: 20
  },

  serviceText:{
    fontSize:16
  },

  darkInput: {
    backgroundColor: "#333",
    borderColor: "#555",
    color: "white",
  },
  bioInput: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    height: 100,
    textAlignVertical: "top",
  },
  saveButton: {
    backgroundColor: "blue",
    borderRadius: 8,
    padding: 15,
    alignItems: "center",
    marginTop: 20,
  },
  saveButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

})

