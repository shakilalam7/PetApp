"use client"

import { useState } from "react"
import {
  TextInput,
  Alert,
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  SafeAreaView,
  StatusBar,
  Image,
} from "react-native"
import { send } from "@emailjs/react-native"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"
import { useTheme } from "./ThemeContent"

export default function EmergencyService() {
  const navigation = useNavigation()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const { isDarkmode } = useTheme()

  const handleSend = async () => {
    const templateParams = {
      name: name,
      email: email,
      message: message,
    }

    if (!name || !email || !message) {
      Alert.alert("Error", "Please fill out all the fields before submitting form")
      return
    }

    try {
      await send("service_hgsmv4m", "template_aibp4ve", templateParams, {
        publicKey: "hZ5MG3KKtS3vnvcBV",
      })

      Alert.alert("Success", "Message successfully sent")
    } catch (error) {
      console.error("Message error", error)
      Alert.alert("Error", error.text || "Failed to send")
    }
  }

  const handleBack = () => {
    navigation.goBack()
  }

  return (
    <SafeAreaView style={[styles.safeArea, isDarkmode ? styles.darkSafeArea : styles.lightSafeArea]}>
      <StatusBar barStyle={isDarkmode ? "light-content" : "dark-content"} />
      <View style={[styles.container, isDarkmode ? styles.darkContainer : styles.lightContainer]}>
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, isDarkmode ? styles.darkText : styles.lightText]}>Emergency Contact</Text>
        </View>

        {/* Emergency icon */}
        <View style={styles.iconContainer}>
          <Image
            source={require("../assets/image/emergency-icon.png")}
            style={styles.emergencyIcon}
            resizeMode="contain"
          />
        </View>

        <Text style={[styles.subtitle, isDarkmode ? styles.darkText : styles.lightText]}>
          Please provide your details for emergency assistance
        </Text>

        {/* Form Fields */}
        <View style={[styles.inputContainer, isDarkmode ? styles.darkInputContainer : styles.lightInputContainer]}>
          <Ionicons name="person-outline" size={24} color={isDarkmode ? "#aaa" : "#888"} style={styles.inputIcon} />
          <TextInput
            style={[styles.input, isDarkmode ? styles.darkInput : styles.lightInput]}
            placeholder="Your Name"
            placeholderTextColor={isDarkmode ? "#aaa" : "#888"}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={[styles.inputContainer, isDarkmode ? styles.darkInputContainer : styles.lightInputContainer]}>
          <Ionicons name="mail-outline" size={24} color={isDarkmode ? "#aaa" : "#888"} style={styles.inputIcon} />
          <TextInput
            style={[styles.input, isDarkmode ? styles.darkInput : styles.lightInput]}
            placeholder="Enter Your email"
            placeholderTextColor={isDarkmode ? "#aaa" : "#888"}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        <View style={[styles.inputContainer, isDarkmode ? styles.darkInputContainer : styles.lightInputContainer]}>
          <Ionicons
            name="alert-circle-outline"
            size={24}
            color={isDarkmode ? "#aaa" : "#888"}
            style={styles.inputIcon}
          />
          <TextInput
            style={[styles.input, styles.messageInput, isDarkmode ? styles.darkInput : styles.lightInput]}
            placeholder="Description of the incident"
            placeholderTextColor={isDarkmode ? "#aaa" : "#888"}
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backIconButton} onPress={handleBack}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  lightSafeArea: {
    backgroundColor: "#f8f9fa",
  },
  darkSafeArea: {
    backgroundColor: "#121212",
  },
  container: {
    flex: 1,
    padding: 20,
  },
  lightContainer: {
    backgroundColor: "#f8f9fa",
  },
  darkContainer: {
    backgroundColor: "#121212",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    marginLeft: 10,
  },
  lightText: {
    color: "#333",
  },
  darkText: {
    color: "white",
  },
  iconContainer: {
    alignSelf: "center",
    marginBottom: 30,
    width: 120,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
  },
  emergencyIcon: {
    width: 120,
    height: 120,
  },
  subtitle: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  lightInputContainer: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  darkInputContainer: {
    backgroundColor: "#2A2A2A",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    padding: 15,
    fontSize: 16,
  },
  lightInput: {
    color: "#333",
  },
  darkInput: {
    color: "white",
  },
  messageInput: {
    minHeight: 120,
    paddingTop: 15,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  sendButton: {
    backgroundColor: "#e53935",
    borderRadius: 10,
    paddingVertical: 15,
    flex: 1,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  backIconButton: {
    backgroundColor: "#1E90FF",
    borderRadius: 10,
    width: 60,
    alignItems: "center",
    justifyContent: "center",
  },
})
