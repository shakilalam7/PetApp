"use client"

import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { useState } from "react"
import { resetPassword } from "../firebase/auth"

export default function Recoverpassword() {
  const navigation = useNavigation() // for navigation between pages
  const [showPasswordFields, setShowPasswordFields] = useState(false) // use to set the visibilty
  const [email, setEmail] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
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
    <View style={styles.container}>
      <Text style={styles.text}>Recover password</Text>

      {/* form */}
      <View>
        <Text style={styles.mailtext}>Enter your email</Text>
        <TextInput
          style={styles.userinput}
          placeholder="email"
          placeholderTextColor={"#aaa"}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View>
        <TouchableOpacity onPress={handleResetPassword} disabled={loading} style={styles.resetButton}>
          <Text style={styles.resetButtonText}>{loading ? "Sending..." : "Reset Password"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.backbuttonContainer}>
        <TouchableOpacity onPress={() => navigation.navigate("Login")} style={styles.userback}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

// style
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  text: {
    padding: 80,
    backgroundColor: "gray",
    fontWeight: "bold",
    fontStyle: "italic",
    textAlign: "center",
  },
  // email/password input
  userinput: {
    borderRadius: 8,
    backgroundColor: "#C0C0C0",
    padding: 20,
    width: "70%",
    paddingHorizontal: 10,
    color: "#000000",
    marginBottom: 30,
    marginLeft: 40,
  },
  //back button
  userback: {
    borderRadius: 5,
    backgroundColor: "green",
    width: 90,
    fontSize: 20,
    padding: 12,
    marginLeft: 50,
    alignItems: "center",
  },

  //text of the continue button
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
  },

  //text of the mailtext
  mailtext: {
    padding: 20,
    textAlign: "center",
    marginRight: 220,
  },

  //text of the password
  passwordtext: {
    textAlign: "center",
    padding: 20,
    marginRight: 170,
  },

  //dog logo
  dog_arrow: {
    width: 100,
    height: 80,
    resizeMode: "contain",
    marginTop: -100,
    marginLeft: 300,
  },

  resetButton: {
    backgroundColor: "purple",
    borderRadius: 5,
    width: "50%",
    padding: 13,
    marginTop: 20,
    alignItems: "center",
    alignSelf: "center",
  },

  resetButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },

  // backbutton
  backbuttonContainer: {
    position: "absolute",
    bottom: 20,
    left: "10%",
    margin: 60,
    transform: [{ translateX: -45 }],
  },
})