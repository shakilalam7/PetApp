"use client"

import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from "react-native"
import { useState } from "react"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import DateTimePicker from "@react-native-community/datetimepicker"
import { LinearGradient } from "expo-linear-gradient"
import { getDatabase, ref, push } from "firebase/database"
import { useAuth } from "./AuthContext"

const defaultColors = {
  background: "#ffffff",
  text: "#000000",
  textSecondary: "#666666",
  cardBackground: "#A855F7",
  card: "#f5f5f5",
  primary: "#1E90FF",
}

const darkColors = {
  background: "#121212",
  text: "#ffffff",
  textSecondary: "#aaaaaa",
  cardBackground: "#7C3AED",
  card: "#333333",
  primary: "#1E90FF",
}

export default function BookingScreen() {
  const navigate = useNavigation()
  const { isDarkmode = false } = useTheme()
  const colors = isDarkmode ? darkColors : defaultColors
  const { currentUser } = useAuth()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [service, setService] = useState("")
  const [minder, setMinder] = useState(null)
  const [minderId, setMinderId] = useState(null)
  const [showMinderModal, setShowMinderModal] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("")
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [date, setDate] = useState(new Date())
  const [petName, setPetName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const services = ["Dog Walking", "Dog Boarding", "Vet Service", "Grooming"]
  const paymentMethods = ["Credit Card", "Apple Pay", "Google Pay"]

  const onConfirmBooking = async () => {
    if (!currentUser) {
      Alert.alert("Error", "You must be logged in to book a service")
      return
    }

    if (!service) {
      Alert.alert("Error", "Please select a service")
      return
    }

    if (!minder) {
      Alert.alert("Error", "Please select a minder")
      return
    }

    if (!paymentMethod) {
      Alert.alert("Error", "Please select a payment method")
      return
    }

    if (!name || !email || !phoneNumber) {
      Alert.alert("Error", "Please fill in all your details")
      return
    }

    if (!petName) {
      Alert.alert("Error", "Please enter your pet's name")
      return
    }

    try {
      setIsSubmitting(true)

      const database = getDatabase()
      const bookingsRef = ref(database, "bookings")

      const bookingData = {
        service,
        minderId,
        minderName: minder,
        date: date.toISOString().split("T")[0],
        paymentMethod,
        ownerName: name,
        ownerEmail: email,
        ownerPhone: phoneNumber,
        petName,
        ownerId: currentUser.uid,
        status: "pending",
        createdAt: new Date().toISOString(),
      }

      await push(bookingsRef, bookingData)

      Alert.alert(
        "Booking Submitted",
        "Your booking request has been sent to the minder. You'll be notified when they respond.",
        [
          {
            text: "OK",
            onPress: () => navigate.goBack(),
          },
        ],
      )
    } catch (error) {
      console.error("Error creating booking:", error)
      Alert.alert("Error", "Failed to submit booking. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSelectMinder = (selectedMinder, selectedMinderId) => {
    setMinder(selectedMinder)
    setMinderId(selectedMinderId)
  }

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigate.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={[styles.title, { color: colors.text }]}>Booking an Appointment</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Fill in the details to schedule your pet care
            </Text>
          </View>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Service Type</Text>
            <View style={styles.serviceButtonsContainer}>
              {services.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.serviceButton,
                    service === item && styles.selectedButton,
                    { backgroundColor: service === item ? colors.primary : colors.card },
                  ]}
                  onPress={() => setService(item)}
                >
                  <Ionicons
                    name={
                      item === "Dog Walking"
                        ? "walk"
                        : item === "Dog Boarding"
                          ? "home"
                          : item === "Vet Service"
                            ? "medkit"
                            : "cut"
                    }
                    size={20}
                    color={service === item ? "#fff" : colors.textSecondary}
                  />
                  <Text style={[styles.serviceText, { color: service === item ? "#fff" : colors.text }]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Date & Time</Text>
            <TouchableOpacity
              onPress={() => setShowDatePicker(true)}
              style={[styles.dateButton, { backgroundColor: colors.card }]}
            >
              <Ionicons name="calendar-outline" size={24} color={colors.textSecondary} />
              <Text style={[styles.dateText, { color: colors.text }]}>
                {date.toLocaleDateString("en-UK", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </Text>
              <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display="spinner"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false)
                  if (selectedDate) setDate(selectedDate)
                }}
                themeVariant={isDarkmode ? "dark" : "light"}
              />
            )}
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Choose a minder</Text>
            <TouchableOpacity
              onPress={() =>
                navigate.navigate("AvailableMinders", {
                  onSelectedMinder: (minderName, id) => handleSelectMinder(minderName, id),
                })
              }
              style={[styles.minderButton, { backgroundColor: colors.card }]}
            >
              {minder ? (
                <View style={styles.minderSelected}>
                  <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                    <Text style={styles.avatarText}>{minder.charAt(0)}</Text>
                  </View>
                  <Text style={[styles.minderName, { color: colors.text }]}>{minder}</Text>
                </View>
              ) : (
                <Text style={[styles.minderPlaceholder, { color: colors.textSecondary }]}>Select a minder</Text>
              )}
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Pet Information</Text>
            <View style={[styles.inputContainer, { backgroundColor: colors.card }]}>
              <Ionicons name="paw-outline" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Pet Name"
                placeholderTextColor={colors.textSecondary}
                value={petName}
                onChangeText={setPetName}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Details</Text>
            <View style={[styles.inputContainer, { backgroundColor: colors.card }]}>
              <Ionicons name="person-outline" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Full Name"
                placeholderTextColor={colors.textSecondary}
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={[styles.inputContainer, { backgroundColor: colors.card }]}>
              <Ionicons name="mail-outline" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Email"
                placeholderTextColor={colors.textSecondary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />
            </View>

            <View style={[styles.inputContainer, { backgroundColor: colors.card }]}>
              <Ionicons name="call-outline" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Phone Number"
                placeholderTextColor={colors.textSecondary}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
            <View style={styles.paymentButtonsContainer}>
              {paymentMethods.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.paymentButton,
                    paymentMethod === item && styles.selectedPaymentButton,
                    { backgroundColor: paymentMethod === item ? colors.primary : colors.card },
                  ]}
                  onPress={() => setPaymentMethod(item)}
                >
                  <Ionicons
                    name={item === "Credit Card" ? "card" : item === "Apple Pay" ? "logo-apple" : "logo-google"}
                    size={20}
                    color={paymentMethod === item ? "#fff" : colors.textSecondary}
                  />
                  <Text style={[styles.paymentText, { color: paymentMethod === item ? "#fff" : colors.text }]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.confirmButton, isSubmitting && styles.disabledButton]}
            onPress={onConfirmBooking}
            disabled={isSubmitting}
          >
            <LinearGradient
              colors={["#1E90FF", "blue"]}
              style={styles.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.confirmText}>{isSubmitting ? "Submitting..." : "Confirm Booking"}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: "center",
    marginRight: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 4,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
  },
  formContainer: {
    paddingBottom: 20,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  serviceButtonsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  serviceButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
    borderRadius: 10,
    width: "48%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedButton: {
    borderWidth: 0.1,
  },
  serviceText: {
    marginLeft: 8,
    fontWeight: "500",
    fontSize: 14,
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    justifyContent: "space-between",
  },
  dateText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
  },
  minderButton: {
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  minderSelected: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarText: {
    color: "white",
    fontWeight: "bold",
  },
  minderName: {
    fontSize: 14,
    fontWeight: "500",
  },
  minderPlaceholder: {
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 8,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
  },
  paymentButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  paymentButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    width: "32%",
  },
  paymentText: {
    marginLeft: 6,
    fontWeight: "500",
    fontSize: 13,
  },
  selectedPaymentButton: {
    borderWidth: 0.2,
  },
  confirmButton: {
    borderRadius: 10,
    marginTop: 20,
    overflow: "hidden",
  },
  disabledButton: {
    opacity: 0.7,
  },
  gradient: {
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  confirmText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
})



