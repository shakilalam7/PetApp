"use client"

import { View, Text, Image, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator } from "react-native"
import { useState, useEffect } from "react"
import { StatusBar } from "expo-status-bar"
import Animated, { FadeInUp } from "react-native-reanimated"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { loginUser } from "../firebase/auth"
import { useAuth } from "./AuthContext"
import * as Location from 'expo-location'
import { getDatabase, ref, update } from "firebase/database"

export default function LoginScreen() {
  const navigation = useNavigation()
  const { currentUser, userData } = useAuth()
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [selectRoles, setSelectedRoles] = useState(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [loginAttempts, setLoginAttempts] = useState(0)
  const [errorMessage, setErrorMessage] = useState("")

  // Maximum login attempts before suggesting password reset
  const MAX_LOGIN_ATTEMPTS = 3

  // Check if user is already logged in
  useEffect(() => {
    if (currentUser && selectRoles) {
      console.log("User already logged in, redirecting to Owner profile by default")
      
      if (selectRoles == "Owner"){
        navigation.reset({
          index:0,
          routes:[{name: "OwnerProfile"}]
        })
      }
      else{
        navigation.reset({
        index:0,
        routes:[{name: "MinderProfile"}],
      });
    }
  }
  }, [currentUser,selectRoles, navigation])

  const handleLogin = async () => {
    // Clear any previous error messages
    setErrorMessage("")

    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password")
      return
    }

    if (!selectRoles) {
      Alert.alert("Error", "Please select a role (Owner or Minder)")
      return
    }

    setLoading(true)
    try {
      // Use a regular log instead of console.error to avoid red screens
      console.log(`Attempting login with email: ${email} and role: ${selectRoles}`)
      const result = await loginUser(email, password)

      if (result.success) {
        console.log("Login successful:", result.userData)
        // Reset login attempts on successful login
        setLoginAttempts(0)

        // If logging in as a Minder, update their location
        if (selectRoles === "Minder" && result.user) {
          try {
            // Request location permission
            let { status } = await Location.requestForegroundPermissionsAsync()
            
            if (status === 'granted') {
              // Get current location
              const location = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
              })
              
              // Update location in database
              const database = getDatabase()
              const userRef = ref(database, `users/${result.user.uid}`)
              
              await update(userRef, {
                location: {
                  latitude: location.coords.latitude,
                  longitude: location.coords.longitude,
                },
                lastLocationUpdate: new Date().toISOString(),
                // Also ensure other minder fields exist
                hourlyRate: result.userData?.hourlyRate || 25,
                rating: result.userData?.rating || 4.5,
                reviewCount: result.userData?.reviewCount || 0,
                userType: "Minder", // Ensure userType is set correctly
                locationSharingEnabled: true // Enable location sharing by default
              })
              
              console.log("Updated minder location on login")
            } else {
              console.log("Location permission denied on login")
            }
          } catch (locationError) {
            console.log("Error updating location on login:", locationError)
            // Continue login process even if location update fails
          }
        }

        // Navigate to the selected profile regardless of user's registered role
        if (selectRoles === "Owner") {
          navigation.reset({
            index: 0,
            routes: [{ name: "OwnerProfile" }],
          })
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: "MinderProfile" }],
          })
        }
      } else {
        console.log("Login failed:", result.error)

        // Increment login attempts
        const newAttempts = loginAttempts + 1
        setLoginAttempts(newAttempts)

        // Show specific alert for credential errors
        if (
          result.code === "auth/wrong-password" ||
          result.code === "auth/invalid-credential" ||
          result.code === "auth/user-not-found" ||
          result.code === "auth/invalid-email"
        ) {
          Alert.alert(
            "Login Failed",
            `Invalid email or password. Please check your credentials and try again. (Attempt ${newAttempts}/${MAX_LOGIN_ATTEMPTS})`,
            [
              {
                text: "Try Again",
                style: "default",
              },
              {
                text: "Forgot Password?",
                onPress: () => navigation.push("Recoverpassword"),
                style: "cancel",
              },
            ],
          )
          // Set error message to display below the login button
          setErrorMessage("Invalid email or password. Please try again.")
        } else {
          // For other errors, show the error message from Firebase
          Alert.alert("Login Failed", result.error || "An error occurred during login")
          setErrorMessage(result.error || "Login failed. Please try again.")
        }

        // If too many failed attempts, suggest password recovery
        if (newAttempts >= MAX_LOGIN_ATTEMPTS) {
          Alert.alert(
            "Too Many Failed Attempts",
            "You've had multiple failed login attempts. Would you like to reset your password?",
            [
              {
                text: "Cancel",
                style: "cancel",
              },
              {
                text: "Reset Password",
                onPress: () => navigation.push("Recoverpassword"),
              },
            ],
          )
          // Reset attempts after showing the alert
          setLoginAttempts(0)
        }
      }
    } catch (error) {
      // Use console.log instead of console.error
      console.log("Login error:", error)
      Alert.alert("Error", error.message)
      setErrorMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    // background image
    <View style={styles.container}>
      <Image style={styles.backgroundImage} source={require("../assets/image/back.jpg")} />
      <StatusBar style="auto" />

      {/* light */}
      <View style={styles.lightContainer}>
        <Animated.Image
          entering={FadeInUp.delay(200).duration(1000).springify()}
          style={styles.image1}
          source={require("../assets/image/pexels-weekendplayer-132340-removebg-preview.png")}
        />

        <Animated.Image
          entering={FadeInUp.delay(300).duration(1000).springify()}
          style={styles.image2}
          source={require("../assets/image/pexels-weekendplayer-132340-removebg-preview.png")}
        />
      </View>

      {/* title and form */}
      <Text style={styles.text}>Choose Login Type</Text>

      {/* form */}
      <View style={styles.cardContainer}>
        {/* Minder Card */}
        <TouchableOpacity
          onPress={() => setSelectedRoles("Minder")}
          style={[styles.card, selectRoles === "Minder" && styles.selectedCard]}
        >
          <Image style={styles.cardImage} source={require("../assets/image/minder.png")} />
          <Text style={styles.cardText}> Minder</Text>
        </TouchableOpacity>

        {/* Owner Card */}
        <TouchableOpacity
          onPress={() => setSelectedRoles("Owner")}
          style={[styles.card, selectRoles === "Owner" && styles.selectedCard]}
        >
          <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
          <Text style={styles.cardText}> Owner</Text>
        </TouchableOpacity>
      </View>

      {selectRoles && (
        <View style={styles.inputContainers}>
          <TextInput
            style={styles.userinput}
            placeholder="Email"
            placeholderTextColor={"white"}
            value={email}
            onChangeText={(text) => {
              setEmail(text)
              setErrorMessage("") // Clear error when user types
            }}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordinput}
              placeholder="Password"
              placeholderTextColor={"white"}
              secureTextEntry={!passwordVisible}
              value={password}
              onChangeText={(text) => {
                setPassword(text)
                setErrorMessage("") // Clear error when user types
              }}
            />

            <TouchableOpacity style={styles.eyeIcon} onPress={() => setPasswordVisible(!passwordVisible)}>
              {/* eye icon */}
              <Ionicons name={passwordVisible ? "eye" : "eye-off"} size={24} color="#808080" />
            </TouchableOpacity>
          </View>

          {/* Moved forgot password link below password field */}
          <TouchableOpacity onPress={() => navigation.push("Recoverpassword")} style={styles.forgotPasswordContainer}>
            <Text style={styles.forgotPasswordText}>Forgot Password (click here)</Text>
          </TouchableOpacity>

          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.LoginbuttonText}>{`Login as ${selectRoles}`}</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
      <View>
        <Text style={styles.buttonTexts}> New user? Create an account</Text>
      </View>

      <TouchableOpacity onPress={() => navigation.push("SignUp")} style={styles.usersignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  )
}

// css styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignContent: "center",
    backgroundColor: "#EC9706",
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: -1,
    resizeMode: "cover",
  },
  lightContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    zIndex: -2,
  },
  image1: {
    height: 180,
    width: 70,
    marginTop: 100,
    opacity: 0.7,
  },
  image2: {
    height: 160,
    width: 70,
    marginTop: 150,
    opacity: 0.6,
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  cardContainer: {
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
    marginTop: 40,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    borderRadius: 10,
    padding: 20,
    marginHorizontal: 10,
    alignItems: "center",
    width: 150,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5, // effect for andriod
  },
  selectedCard: {
    backgroundColor: "rgba(100, 100, 255, 0.6)",
    borderWidth: 2,
    borderColor: "#fff",
  },
  passwordContainer: {
    position: "relative",
  },
  eyeIcon: {
    position: "absolute",
    right: 15,
    top: 12,
  },
  cardImage: {
    width: 160,
    height: 100,
    left: -10,
    marginBottom: 10,
    borderRadius: 50,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  inputContainers: {
    marginTop: 30,
    width: "100%",
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  userinput: {
    height: 50,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  passwordinput: {
    height: 50,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    paddingHorizontal: 10,
    paddingRight: 50, // Make room for the eye icon
  },
  
  // New styles for the forgot password link
  forgotPasswordContainer: {
    alignItems: "flex-end",
    marginBottom: 15,
  },
  forgotPasswordText: {
    color: "#0000EE",
    textDecorationLine: "underline",
  },
  loginButton: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  LoginbuttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
  usersignup: {
    position: "absolute",
    color: "#007BFF",
    backgroundColor: "blue",
    fontSize: 20,
    padding: 15,
    width: "30%",
    borderRadius: 30,
    alignItems: "center",
    margin: 150,
    bottom: -70,
  },
  buttonTexts: {
    top: 30,
    textAlign: "center",
  },
  buttonText: {
    fontWeight: "bold",
    color: "white",
  },
  errorText: {
    color: "#FF3B30",
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "500",
  },
})