"use client"

import { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "../ThemeContent"
import { logoutUser } from "../../firebase/auth"

export default function SettingsScreen() {
  const navigation = useNavigation()
  const { isDarkmode, toggleTheme } = useTheme()
  const [notificationsOn, setNotificationOn] = useState(false)

  const toggleNotifications = () => {
    setNotificationOn(!notificationsOn)
  }

  const handleSignOut = async () => {
    try {
      const result = await logoutUser()
      if (result.success) {
        navigation.replace("Login")
      } else {
        Alert.alert("Error", result.error)
      }
    } catch (error) {
      Alert.alert("Error", error.message)
    }
  }

  const handleAppearance = () => {
    toggleTheme()
  }

  return (
    <View style={[styles.settingsContainer, isDarkmode && styles.darkmodeContainer]}>
      <Text style={[styles.settingsHeader, isDarkmode && styles.darkTextHeader]}>Settings</Text>

      <TouchableOpacity style={styles.settingsOptions} onPress={toggleNotifications}>
        <Ionicons
          name={notificationsOn ? "notifications" : "notifications-off"}
          size={24}
          color={notificationsOn ? "black" : "black"}
        />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Notification</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions} onPress={handleAppearance}>
        <Ionicons name={isDarkmode ? "sunny" : "moon"} size={24} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Appearance</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="chatbubble-ellipses-outline" size={24} color={isDarkmode} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Feedback</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="alarm-outline" size={24} color={isDarkmode} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Reminder</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="lock-closed-outline" size={24} color={isDarkmode} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Privacy & Security</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="wallet-outline" size={24} color={isDarkmode ? "white" : "black"} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>My Subscription</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="help-circle-outline" size={24} color={isDarkmode} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Help & Support</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="cog-outline" size={24} color={isDarkmode} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>System Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.signOutText]} onPress={handleSignOut}>
        <Ionicons name="log-out-outline" size={24} color="#E63946" />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  settingsContainer: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: 20,
  },
  settingsHeader: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  settingsOptions: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    backgroundColor: "white",
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  optionText: {
    fontSize: 16,
    marginLeft: 15,
    color: "#333",
  },
  signOutText: {
    backgroundColor: "rgba(164, 162, 158, 0.4)",
  },
  darkmodeContainer: {
    backgroundColor: "#121212",
  },
  darkText: {
    color: "black",
  },
  darkTextHeader: {
    color: "white",
  },
})

