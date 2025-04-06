"use client"

import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Image, Modal, Platform } from "react-native"
import { useState, useEffect } from "react"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import { LinearGradient } from "expo-linear-gradient"
import { getDatabase, ref, push, get } from "firebase/database"
import { useAuth } from "./AuthContext"
import RateReview from "./RateReview"
import DateTimePicker from '@react-native-community/datetimepicker'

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

export default function BookingScreen({ route }) {
  const navigate = useNavigation()
  const { isDarkmode = false } = useTheme()
  const colors = isDarkmode ? darkColors : defaultColors
  const { currentUser } = useAuth()

  // Get booking data from route params if available
  const { bookingId, viewOnly, bookingData } = route.params || { viewOnly: false }
  const isViewingBooking = viewOnly === true && bookingData !== undefined

  // State for review section
  const [showReviewSection, setShowReviewSection] = useState(false)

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

  // New state for pet selection
  const [userPets, setUserPets] = useState([])
  const [showPetSelector, setShowPetSelector] = useState(false)
  const [selectedPet, setSelectedPet] = useState(null)

  const services = ["Dog Walking", "Dog Boarding", "Vet Service", "Grooming"]
  const paymentMethods = ["Credit Card", "Apple Pay", "Google Pay"]

  // Populate form with booking data if viewing an existing booking
  useEffect(() => {
    if (isViewingBooking) {
      // Set service
      setService(bookingData.service || "")

      // Set minder
      setMinder(bookingData.minderName || null)
      setMinderId(bookingData.minderId || null)

      // Set date
      if (bookingData.date) {
        const bookingDate = new Date(bookingData.date)
        if (!isNaN(bookingDate.getTime())) {
          setDate(bookingDate)
        }
      }

      // Set payment method
      setPaymentMethod(bookingData.paymentMethod || "")

      // Set user details
      setName(bookingData.ownerName || "")
      setEmail(bookingData.ownerEmail || "")
      setPhoneNumber(bookingData.ownerPhone || "")

      // Set pet name
      setPetName(bookingData.petName || "")
    }
  }, [isViewingBooking, bookingData])

  // Fetch user's pets when component mounts
  useEffect(() => {
    // Check if we have minder data from navigation params
    const params = route.params || {}
    if (params.selectedMinderName && params.selectedMinderId) {
      console.log("Setting minder from navigation params:", params.selectedMinderName)
      setMinder(params.selectedMinderName)
      setMinderId(params.selectedMinderId)
    }

    if (currentUser) {
      fetchUserPets()

      // Also fetch user details if available and not viewing a booking
      if (isViewingBooking !== true) {
        const database = getDatabase()
        const userRef = ref(database, `users/${currentUser.uid}`)

        get(userRef)
          .then((snapshot) => {
            if (snapshot.exists()) {
              const userData = snapshot.val()
              if (userData.username) setName(userData.username)
              if (userData.email) setEmail(userData.email)
              if (userData.phoneNumber) setPhoneNumber(userData.phoneNumber)
            }
          })
          .catch((error) => {
            console.error("Error fetching user data:", error)
          })
      }
    }
  }, [route.params, isViewingBooking, bookingData, currentUser])

  // Set selected pet when pets are loaded and we're viewing a booking
  useEffect(() => {
    if (isViewingBooking && userPets.length > 0 && bookingData.petName) {
      const matchingPet = userPets.find((pet) => pet.name === bookingData.petName)
      if (matchingPet) {
        setSelectedPet(matchingPet)
      }
    }
  }, [userPets, isViewingBooking, bookingData])

  const fetchUserPets = async () => {
    try {
      const database = getDatabase()
      const petsRef = ref(database, `users/${currentUser.uid}/pets`)

      const snapshot = await get(petsRef)
      if (snapshot.exists()) {
        const petsData = snapshot.val()
        let petsArray = []

        // If pets are stored as an object with keys (which is how Firebase stores push() data)
        if (!Array.isArray(petsData)) {
          petsArray = Object.keys(petsData).map((key) => ({
            id: key,
            name: petsData[key].petName, // Use petName from the data
            petName: petsData[key].petName,
            image: petsData[key].petImage ? { uri: petsData[key].petImage } : require("../assets/image/cute_dog.png"),
            age: petsData[key].petAge,
            weight: petsData[key].petWeight,
            gender: petsData[key].petGender,
            description: petsData[key].petDescription,
          }))
        } else {
          // Handle array format (unlikely with Firebase, but just in case)
          petsArray = petsData
            .filter((pet) => pet !== null)
            .map((pet) => ({
              id: pet.id || Math.random().toString(),
              name: pet.petName || pet.name,
              petName: pet.petName || pet.name,
              image: pet.petImage ? { uri: pet.petImage } : require("../assets/image/cute_dog.png"),
              age: pet.petAge || pet.age,
              weight: pet.petWeight || pet.weight,
              gender: pet.petGender || pet.gender,
              description: pet.petDescription || pet.description,
            }))
        }

        console.log("Fetched pets:", petsArray)
        setUserPets(petsArray)
      } else {
        console.log("No pets found in database")
        setUserPets([])
      }
    } catch (error) {
      console.error("Error fetching pets:", error)
      setUserPets([])
    }
  }

  const handleSelectPet = (pet) => {
    console.log("Selected pet:", pet)
    setSelectedPet(pet)
    setPetName(pet.petName || pet.name)
    setShowPetSelector(false)
  }

  // Handle date change from the date picker
  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date
    setShowDatePicker(Platform.OS === 'ios') // On iOS, don't hide the picker automatically
    setDate(currentDate)
  }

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

    if (!selectedPet) {
      Alert.alert("Error", "Please select a pet")
      return
    }

    try {
      setIsSubmitting(true)

      const database = getDatabase()
      const bookingsRef = ref(database, "bookings")

      // Make sure we have a valid pet name
      const petNameToUse = selectedPet.petName || selectedPet.name

      if (!petNameToUse) {
        throw new Error("Pet name is missing")
      }

      const bookingData = {
        service,
        minderId,
        minderName: minder,
        date: date.toISOString().split("T")[0],
        time: date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        paymentMethod,
        ownerName: name,
        ownerEmail: email,
        ownerPhone: phoneNumber,
        petName: petNameToUse,
        petId: selectedPet.id,
        ownerId: currentUser.uid,
        status: "pending",
        createdAt: new Date().toISOString(),
      }

      console.log("Creating booking with data:", bookingData)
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

  // Add this new function to handle the minder selection callback
  const handleSelectMinder = (selectedMinderName, selectedMinderId) => {
    console.log("Minder selected in BookingScreen:", selectedMinderName, selectedMinderId)
    setMinder(selectedMinderName)
    setMinderId(selectedMinderId)
  }

  const navigateToMinderSelection = () => {
    console.log("Navigating to minder selection")
    navigate.navigate("AvailableMinders", {
      onSelectedMinder: handleSelectMinder,
    })
  }

  const handleReviewSubmitted = () => {
    // Hide review section after submission
    setShowReviewSection(false)

    // Show success message
    Alert.alert("Review Submitted", "Thank you for your feedback!", [{ text: "OK" }])
  }

  const navigateToRateReview = () => {
    if (bookingData && bookingData.minderId) {
      console.log("Navigating to rate review with minderId:", bookingData.minderId)

      // Ensure we have valid data before navigating
      const minderData = {
        minderId: bookingData.minderId,
        minderName: bookingData.minderName || "Your Minder",
      }

      navigate.navigate("RateReviewScreen", minderData)
    } else {
      console.error("Missing minder information in booking data")
      Alert.alert("Error", "Cannot rate minder - missing information")
    }
  }

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigate.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={[styles.title, { color: colors.text }]}>
              {isViewingBooking ? "Booking Details" : "Booking an Appointment"}
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {isViewingBooking ? "View your booking information" : "Fill in the details to schedule your pet care"}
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
                  onPress={() => !isViewingBooking && setService(item)}
                  disabled={isViewingBooking}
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
              style={[styles.dateButton, { backgroundColor: colors.card }]}
              onPress={() => !isViewingBooking && setShowDatePicker(true)}
              disabled={isViewingBooking}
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
            </TouchableOpacity>
            
            {/* Date Picker */}
            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="datetime"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={onDateChange}
                minimumDate={new Date()}
                style={styles.datePicker}
              />
            )}
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Choose a minder</Text>
            <TouchableOpacity
              style={[styles.minderButton, { backgroundColor: colors.card }]}
              onPress={() => !isViewingBooking && navigateToMinderSelection()}
              disabled={isViewingBooking}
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
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Pet Information</Text>
            <TouchableOpacity
              style={[styles.petSelectorButton, { backgroundColor: colors.card }]}
              onPress={() => !isViewingBooking && setShowPetSelector(true)}
              disabled={isViewingBooking}
            >
              <Ionicons name="paw-outline" size={20} color={colors.textSecondary} />
              {selectedPet ? (
                <View style={styles.selectedPetContainer}>
                  <Image source={selectedPet.image} style={styles.selectedPetImage} />
                  <Text style={[styles.selectedPetName, { color: colors.text }]}>{selectedPet.name}</Text>
                </View>
              ) : petName ? (
                <Text style={[styles.selectedPetName, { color: colors.text, marginLeft: 10 }]}>{petName}</Text>
              ) : (
                <Text style={[styles.petPlaceholder, { color: colors.textSecondary }]}>Select a pet</Text>
              )}
            </TouchableOpacity>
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
                onChangeText={(text) => !isViewingBooking && setName(text)}
                editable={!isViewingBooking}
              />
            </View>

            <View style={[styles.inputContainer, { backgroundColor: colors.card }]}>
              <Ionicons name="mail-outline" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Email"
                placeholderTextColor={colors.textSecondary}
                value={email}
                onChangeText={(text) => !isViewingBooking && setEmail(text)}
                editable={!isViewingBooking}
              />
            </View>

            <View style={[styles.inputContainer, { backgroundColor: colors.card }]}>
              <Ionicons name="call-outline" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Phone Number"
                placeholderTextColor={colors.textSecondary}
                value={phoneNumber}
                onChangeText={(text) => !isViewingBooking && setPhoneNumber(text)}
                editable={!isViewingBooking}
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
                  onPress={() => !isViewingBooking && setPaymentMethod(item)}
                  disabled={isViewingBooking}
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

          {/* Action buttons */}
          <View style={styles.actionButtonsContainer}>
            {isViewingBooking ? (
              <>
                <TouchableOpacity style={styles.actionButton} onPress={() => navigate.goBack()}>
                  <LinearGradient
                    colors={["#1E90FF", "blue"]}
                    style={styles.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.actionButtonText}>Back to Bookings</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={navigateToRateReview}>
                  <LinearGradient
                    colors={["#4CAF50", "#2E7D32"]}
                    style={styles.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.actionButtonText}>Rate Minder</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity style={styles.actionButton} onPress={() => navigate.goBack()}>
                  <LinearGradient
                    colors={["#F44336", "#D32F2F"]}
                    style={styles.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.actionButtonText}>Cancel</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={onConfirmBooking} disabled={isSubmitting}>
                  <LinearGradient
                    colors={["#4CAF50", "#2E7D32"]}
                    style={styles.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.actionButtonText}>{isSubmitting ? "Submitting..." : "Confirm Booking"}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            )}
          </View>

          {/* Review section (toggled by Rate Minder button) */}
          {showReviewSection && (
            <View style={styles.reviewSection}>
              <RateReview minderId={bookingData?.minderId} onReviewSubmitted={handleReviewSubmitted} />
            </View>
          )}
        </View>
      </View>

      {/* Pet Selector Modal */}
      <Modal
        visible={showPetSelector}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowPetSelector(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.petSelectorModal, { backgroundColor: colors.background }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Select a Pet</Text>
              <TouchableOpacity onPress={() => setShowPetSelector(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            <View style={styles.petsGrid}>
              {userPets.map((pet) => (
                <TouchableOpacity key={pet.id} style={styles.petItem} onPress={() => handleSelectPet(pet)}>
                  <Image source={pet.image} style={styles.petImage} />
                  <Text style={[styles.petName, { color: colors.text }]}>{pet.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>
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
  datePicker: {
    marginTop: 10,
    backgroundColor: 'transparent',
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
  petSelectorButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    justifyContent: "flex-start",
  },
  selectedPetContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
  },
  selectedPetImage: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 10,
  },
  selectedPetName: {
    fontSize: 14,
    fontWeight: "500",
  },
  petPlaceholder: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  petSelectorModal: {
    width: "90%",
    maxHeight: "80%",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  petsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
  },
  petItem: {
    width: "45%",
    alignItems: "center",
    marginBottom: 20,
  },
  petImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 8,
  },
  petName: {
    fontSize: 16,
    fontWeight: "500",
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
  actionButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  actionButton: {
    flex: 1,
    borderRadius: 10,
    overflow: "hidden",
    marginHorizontal: 5,
  },
  gradient: {
    padding: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  actionButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  reviewSection: {
    marginTop: 20,
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 16,
  },
})