"use client"

import { useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native"
import { TextInput } from "react-native-gesture-handler"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"

export default function EmergencyService() {
  const navigation = useNavigation()
  const { isDarkmode } = useTheme()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = () => {
    // Validate inputs
    if (!name.trim() || !email.trim() || !description.trim()) {
      Alert.alert("Missing Information", "Please fill in all fields")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      Alert.alert("Invalid Email", "Please enter a valid email address")
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      Alert.alert(
        "Emergency Request Sent",
        "We have received your emergency request. A pet care specialist will contact you shortly.",
        [
          {
            text: "OK",
            onPress: () => navigation.goBack(),
          },
        ],
      )
    }, 1500)
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[styles.container, isDarkmode && styles.darkContainer]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Emergency Contact</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Emergency icon */}
        <View style={styles.iconContainer}>
          <Image
            source={require("../assets/image/emergency-icon.png")}
            style={styles.emergencyIcon}
            defaultSource={require("../assets/image/cute_dog.png")} // Fallback to cute dog if emergency icon not found
          />
        </View>

        <View style={styles.formContainer}>
          <Text style={[styles.formLabel, isDarkmode && styles.darkText]}>
            Please provide your details for emergency assistance
          </Text>

          {/* Input fields */}
          <View style={[styles.inputContainer, isDarkmode && styles.darkInputContainer]}>
            <Ionicons name="person-outline" size={20} color={isDarkmode ? "#aaa" : "#666"} style={styles.inputIcon} />
            <TextInput
              style={[styles.input, isDarkmode && styles.darkInput]}
              placeholder="Your Name"
              placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={[styles.inputContainer, isDarkmode && styles.darkInputContainer]}>
            <Ionicons name="mail-outline" size={20} color={isDarkmode ? "#aaa" : "#666"} style={styles.inputIcon} />
            <TextInput
              style={[styles.input, isDarkmode && styles.darkInput]}
              placeholder="Enter Your email"
              placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={[styles.textAreaContainer, isDarkmode && styles.darkInputContainer]}>
            <Ionicons
              name="alert-circle-outline"
              size={20}
              color={isDarkmode ? "#aaa" : "#666"}
              style={styles.inputIcon}
            />
            <TextInput
              style={[styles.textArea, isDarkmode && styles.darkInput]}
              placeholder="Description of the incident"
              placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              value={description}
              onChangeText={setDescription}
            />
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.sendButton} onPress={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? (
                <Text style={styles.buttonText}>Sending...</Text>
              ) : (
                <Text style={styles.buttonText}>Send</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.backButtonLarge} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingTop: 10,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  darkText: {
    color: "white",
  },
  placeholder: {
    width: 40, // Same width as back button for centering
  },
  iconContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  emergencyIcon: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  formContainer: {
    marginTop: 10,
  },
  formLabel: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
    color: "#555",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
    paddingVertical: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  darkInputContainer: {
    backgroundColor: "#333",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: "#333",
  },
  darkInput: {
    color: "white",
  },
  textAreaContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    alignItems: "flex-start",
  },
  textArea: {
    flex: 1,
    height: 120,
    fontSize: 16,
    color: "#333",
    textAlignVertical: "top",
    paddingTop: 5,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  sendButton: {
    backgroundColor: "#E63946",
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 30,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    marginRight: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  backButtonLarge: {
    backgroundColor: "#1E90FF",
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
})
