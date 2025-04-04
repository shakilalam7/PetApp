"use client"

import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { useState } from "react"
import { resetPassword } from "../firebase/auth"

export default function Recoverpassword() {
  const navigation = useNavigation() // for navigation between pages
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
    <View style={styles.container}>
      <Text style={styles.title}>Recover password</Text>

      {/* Email form */}
        <Text style={styles.label}>Enter your email</Text>
        <TextInput
          style={styles.userinput}
          placeholder="name@email.com"
          placeholderTextColor={"#888"}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />


       {/* Reset Password Button */}
        <TouchableOpacity onPress={handleResetPassword} disabled={loading} style={styles.resetButton}>
          {loading ? <ActivityIndicator color = "#fff"/> : <Text style={styles.resetButtonText}> Reset Password</Text>}
        </TouchableOpacity>
    

      {/* Back button */}
        <TouchableOpacity onPress={() => navigation.navigate("Login")} style={styles.backbutton}>
          <Text style={styles.backButtonText}>Back to Login</Text>
        </TouchableOpacity>
      </View>
  )
}

// style
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'#f4f5f7',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  title:{
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20
  },
  label:{
    fontSize: 16,
    color: '#555',
    alignSelf: 'flex-start',
    marginBottom: 5
  },

  // email/password input
  userinput: {
    width: "100%",
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width:0, height: 2},
    shadowRadius: 3,
    elevation: 2
  },

  resetButton: {
    width: '80%',
    backgroundColor: "#1E90FF",
    alignItems: "center",
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#1E90FF',
    shadowOpacity: 0.3,
    shadowOffset: {width:0, height: 4},
    shadowRadius: 5,
    elevation: 3
  },

  resetButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },

  // backbutton
  backbutton: {
    marginTop: 20,
  },
  backButtonText:{
    fontSize: 20,
    color: "#1E90FF",
    fontWeight: 'bold',
    fontStyle: 'italic',
    textDecorationLine: 'underline',
  },
})