"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { database } from "../firebase/config"
import { ref, update } from "firebase/database"
import { useAuth } from "./AuthContext" // Updated path

export default function ChooseAccount() {
  const navigation = useNavigation()
  const [loading, setLoading] = useState(false)
  const { currentUser } = useAuth()

  // Check if user is authenticated
  useEffect(() => {
    if (!currentUser) {
      Alert.alert("Authentication Required", "You need to be logged in to access this page.", [
        { text: "OK", onPress: () => navigation.replace("Login") },
      ])
    }
  }, [currentUser, navigation])

  const handleAccountTypeSelection = async (accountType) => {
    if (!currentUser) {
      Alert.alert("Error", "You must be logged in to select an account type")
      navigation.replace("Login")
      return
    }

    setLoading(true)
    try {
      // Update the user's account type in Realtime Database
      await update(ref(database, `users/${currentUser.uid}`), {
        userType: accountType,
      })

      // Navigate to the appropriate profile page
      if (accountType === "Owner") {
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
    } catch (error) {
      Alert.alert("Error", error.message)
    } finally {
      setLoading(false)
    }
  }

  // If not authenticated, don't render the main content
  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Authentication Required</Text>
      </View>
    )
  }

  return (
    <View>
      <Text style={styles.text}>Choose Account Type to Login with</Text>

      <View>
        <TouchableOpacity
          onPress={() => handleAccountTypeSelection("Owner")}
          style={styles.ownerButton}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Owner</Text>
        </TouchableOpacity>
      </View>

      <View>
        <TouchableOpacity
          onPress={() => handleAccountTypeSelection("Minder")}
          style={styles.minderButton}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Minder</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.push("Login")} style={styles.back}>
        <Text style={styles.backtext}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  ownerButton: {
    borderRadius: 5,
    backgroundColor: "#A94064",
    width: 170,
    padding: 25,
    margin: 110,
    marginBottom: -90,
    alignItems: "center",
  },
  minderButton: {
    borderRadius: 5,
    backgroundColor: "#A94064",
    width: 170,
    padding: 25,
    margin: 110,
    alignItems: "center",
  },
  text: {
    padding: 80,
    backgroundColor: "gray",
    fontWeight: "bold",
    fontStyle: "italic",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 30,
  },
  back: {
    borderRadius: 5,
    backgroundColor: "gray",
    width: 180,
    padding: 5,
    margin: 110,
    alignItems: "center",
    marginTop: -14,
  },
  backtext: {
    fontSize: 20,
    fontWeight: "bold",
  },
})

