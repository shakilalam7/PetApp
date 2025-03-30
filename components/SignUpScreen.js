"use client"

import { useState, useEffect } from "react"
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native"
import { StatusBar } from "expo-status-bar"
import Animated, { FadeInUp } from "react-native-reanimated"
import { useNavigation } from "@react-navigation/native"
import { registerUser } from "../firebase/auth"
import { useAuth } from "./AuthContext"

export default function SignUpScreen() {
  const navigation = useNavigation()
  const { currentUser, userData } = useAuth()
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)

  // Check if user is already logged in
  useEffect(() => {
    if (currentUser && userData) {
      console.log("User already logged in, redirecting to profile")
      if (userData.userType === "Owner") {
        navigation.replace("OwnerProfile")
      } else if (userData.userType === "Minder") {
        navigation.replace("MinderProfile")
      } else {
        navigation.replace("ChooseAccount")
      }
    }
  }, [currentUser, userData, navigation])

  const handleSignUp = async () => {
    // Basic validation
    if (!username || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields")
      return
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match")
      return
    }

    setLoading(true)
    try {
      console.log(`Attempting to register user: ${email}`)
      // Register user as an Owner by default
      const result = await registerUser(email, password, username, "Owner")

      if (result.success) {
        console.log("Registration successful")

        // Navigate directly to OwnerProfile
        navigation.reset({
          index: 0,
          routes: [{ name: "OwnerProfile" }],
        })
      } else {
        console.log("Registration failed:", result.error)
        Alert.alert("Error", result.error)
      }
    } catch (error) {
      console.error("Registration error:", error)
      Alert.alert("Error", error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <StatusBar style="light" />

          {/* Images at the top */}
          <View style={styles.imageContainer}>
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

          {/* Title */}
          <Text style={styles.title}>SignUp</Text>

          {/* Form */}
          <View style={styles.formContainer}>
            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor="white"
              value={username}
              onChangeText={setUsername}
            />

            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="white"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="white"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TextInput
              style={styles.input}
              placeholder="Confirm password"
              placeholderTextColor="white"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <TouchableOpacity style={styles.signupButton} onPress={handleSignUp} disabled={loading}>
              <Text style={styles.buttonText}>{loading ? "Signing Up..." : "SignUp"}</Text>
            </TouchableOpacity>
          </View>

          {/* Login link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.push("Login")} style={styles.loginButton}>
              <Text style={styles.loginButtonText}>Login Here</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#EC9706",
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  imageContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  image1: {
    height: 225,
    width: 90,
  },
  image2: {
    height: 160,
    width: 65,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 30,
  },
  formContainer: {
    paddingHorizontal: 30,
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    color: "white",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  signupButton: {
    backgroundColor: "blue",
    height: 50,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  loginContainer: {
    flexDirection: "column",
    alignItems: "center",
    marginTop: 20,
  },
  loginText: {
    color: "white",
    fontSize: 16,
    fontStyle: "italic",
    marginBottom: 10,
  },
  loginButton: {
    padding: 10,
  },
  loginButtonText: {
    color: "blue",
    fontWeight: "bold",
    fontSize: 17,
  },
})










