"use client"

import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from "react-native"
import { useState } from "react"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import { FlatList } from "react-native"
import DateTimePicker from "@react-native-community/datetimepicker"
import { LinearGradient } from "expo-linear-gradient"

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

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [service, setService] = useState("")
  const [minder, setMinder] = useState(null)
  const [showMinderModal, setShowMinderModal] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("")
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [date, setDate] = useState(new Date())

  const services = ["Dog Walking", "Dog Boarding", "Vet Service", "Grooming"]
  const paymentMethods = ["Credit Card", "Apple Pay", "Google Pay"]

  const onConfirmBooking = () => {
    alert(`Booking Confirmed for ${service} with ${minder} on ${date.toDateString()}`)
  }

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.f_arrow} onPress={() => navigate.goBack()}>
            <Ionicons name="arrow-back" size={30} color={colors.textSecondary} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.text }]}>Booking an Appointment</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Fill in the details to schedule your pet care
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Service Type</Text>

          <View style={styles.flatListContainer}>
            <FlatList
              data={services}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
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
              )}
            />
          </View>
        </View>

        {/* select date for the booking */}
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

        {/* Minder Selection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Choose a minder</Text>
          <TouchableOpacity
            onPress={() => navigate.navigate("AvailableMinders", { onselectMinder: setMinder })}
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

        {/* User Details */}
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

          <View style={styles.flatListContainer}>
            <FlatList
              data={paymentMethods}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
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
              )}
            />
          </View>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmButton} onPress={onConfirmBooking}>
          <LinearGradient
            colors={["#1E90FF", "blue"]}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.confirmText}>Confirm Booking</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 70,
  },
  header: {
    marginBottom: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    maxWidth: "80%",
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },
  flatListContainer: {
    height: 70,
  },
  serviceButton: {
    alignItems: "center",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginRight: 10,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedButton: {
    borderWidth: 0.1,
  },
  serviceText: {
    marginLeft: 8,
    fontWeight: "500",
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    justifyContent: "space-between",
  },
  dateText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
  },
  minderButton: {
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderColor: "#A855F7",
  },
  minderSelected: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "white",
    fontWeight: "bold",
  },
  minderName: {
    fontSize: 16,
    fontWeight: "500",
  },
  minderPlaceholder: {
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  paymentButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginRight: 10,
  },
  selectedPaymentButton: {
    borderWidth: 0.2,
  },
  confirmButton: {
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 40,
    overflow: "hidden",
  },
  gradient: {
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  confirmText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
    marginRight: 10,
  },
  f_arrow: {
    marginRight: 360,
  },
})

