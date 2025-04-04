"use client"

import { View, Text, Image, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator } from "react-native"
import { useState } from "react"
import { StatusBar } from "expo-status-bar"
import Animated, { FadeInUp } from "react-native-reanimated"
import { useNavigation } from "@react-navigation/native"
import { resetPassword } from "../firebase/auth"

export default function Recoverpassword() {
  const navigation = useNavigation()
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email address")
      return
    }

    setLoading(true)
    try {
      const result = await resetPassword(email)

      if (result.success) {
        Alert.alert("Password Reset Email Sent", "Please check your email for instructions to reset your password.", [
          { text: "OK", onPress: () => navigation.navigate("Login") },
        ])
      } else {
        Alert.alert("Error", result.error)
      }
    } catch (error) {
      Alert.alert("Error", error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    // background container
    <View style={styles.container}>
      <Image style={styles.backgroundImage} source={require("../assets/image/back.jpg")} />
      <StatusBar style="auto" />

      {/* light effects */}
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

      {/* title */}
      <Text style={styles.text}>Recover Password</Text>

      {/* form */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.userinput}
          placeholder="Email"
          placeholderTextColor={"white"}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity style={styles.resetButton} onPress={handleResetPassword} disabled={loading}>
          {loading ? <ActivityIndicator color="white" /> : <Text style={styles.resetButtonText}>Reset Password</Text>}
        </TouchableOpacity>
      </View>

      <View>
        <Text style={styles.instructionText}>
          Enter your email address and we'll send you instructions to reset your password
        </Text>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate("Login")} style={styles.backButton}>
        <Text style={styles.buttonText}>Back to Login</Text>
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
  inputContainer: {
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
  resetButton: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
  instructionText: {
    textAlign: "center",
    marginTop: 20,
    paddingHorizontal: 30,
    color: "#333",
  },
  backButton: {
    position: "absolute",
    backgroundColor: "blue",
    padding: 15,
    width: "30%",
    borderRadius: 30,
    alignItems: "center",
    bottom: 50,
    alignSelf: "center",
  },
  buttonText: {
    fontWeight: "bold",
    color: "white",
  },
})

