"use client"

import { useEffect, useState } from "react"
import { View, Text, ActivityIndicator, StyleSheet } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { useAuth } from "./AuthContext" // Updated path

export const withProtectedRoute = (Component) => {
  return function ProtectedRoute(props) {
    const { currentUser, loading, authChecked } = useAuth()
    const navigation = useNavigation()
    const [accessChecked, setAccessChecked] = useState(false)

    useEffect(() => {
      console.log("Protected Route Check:", {
        component: Component.name || "Unknown",
        authChecked,
        loading,
        currentUser: currentUser?.uid || "none",
      })

      // Only proceed if auth has been checked
      if (!authChecked) return

      // If not loading and no user, redirect to login
      if (!loading && !currentUser) {
        console.log("No authenticated user, redirecting to Login")
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        })
        return
      }

      // If we got here, user has access (no role checking)
      console.log("Access granted to protected route")
      setAccessChecked(true)
    }, [currentUser, loading, authChecked, navigation])

    // Show loading while checking auth
    if (loading || !authChecked || !accessChecked) {
      return (
        <View style={styles.container}>
          <ActivityIndicator size="large" color="#A94064" />
          <Text style={styles.loadingText}>Checking authentication...</Text>
        </View>
      )
    }

    // If authenticated, render the component (no role checking)
    return <Component {...props} />
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
})






