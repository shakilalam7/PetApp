"use client"

import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from "react-native"
import { useState, useEffect } from "react"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import { getDatabase, ref, onValue, update, push } from "firebase/database"
import { useAuth } from "./AuthContext"

const BookingApprovalScreen = ({ route, navigation }) => {
  const { selectedDate, selectedActivity } = route.params || {}
  const { isDarkmode } = useTheme()
  const { currentUser } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!currentUser) return

    const fetchBookings = () => {
      const database = getDatabase()
      const bookingsRef = ref(database, "bookings")

      onValue(
        bookingsRef,
        (snapshot) => {
          if (snapshot.exists()) {
            const bookingsData = snapshot.val()
            const bookingsList = []

            // Filter bookings for this minder
            Object.keys(bookingsData).forEach((bookingId) => {
              const booking = bookingsData[bookingId]
              if (booking.minderId === currentUser.uid) {
                bookingsList.push({
                  id: bookingId,
                  ...booking,
                })
              }
            })

            setBookings(bookingsList)
          } else {
            setBookings([])
          }
          setLoading(false)
        },
        (error) => {
          console.error("Error fetching bookings:", error)
          Alert.alert("Error", "Failed to load bookings")
          setLoading(false)
        },
      )
    }

    fetchBookings()
  }, [currentUser])

  const handleBookingAction = (bookingId, status) => {
    const database = getDatabase()
    const bookingRef = ref(database, `bookings/${bookingId}`)

    update(bookingRef, {
      status,
      updatedAt: new Date().toISOString(),
    })
      .then(() => {
        // Create a notification for the pet owner
        const booking = bookings.find((b) => b.id === bookingId)
        if (booking && booking.ownerId) {
          const notificationsRef = ref(database, `notifications/${booking.ownerId}`)
          const notification = {
            type: "booking_update",
            bookingId: bookingId,
            status: status,
            minderName: currentUser?.displayName || "Your minder",
            petName: booking.petName,
            service: booking.service,
            date: booking.date,
            time: booking.time || "Scheduled time",
            createdAt: new Date().toISOString(),
            read: false,
          }

          push(notificationsRef, notification)
            .then(() => {
              console.log("Notification sent to pet owner")
            })
            .catch((error) => {
              console.error("Error sending notification:", error)
            })
        }

        Alert.alert(
          status === "approved" ? "Booking Approved" : "Booking Declined",
          status === "approved"
            ? "The pet owner will be notified of your approval."
            : "The pet owner will be notified that you declined this booking.",
        )
      })
      .catch((error) => {
        console.error("Error updating booking:", error)
        Alert.alert("Error", "Failed to update booking status")
      })
  }

  const renderBookingItem = ({ item }) => (
    <View style={[styles.bookingCard, isDarkmode && styles.darkBookingCard]}>
      <View style={styles.bookingHeader}>
        <Text style={[styles.bookingDate, isDarkmode && styles.darkText]}>Date: {item.date || "Not specified"}</Text>
        <Text
          style={[
            styles.bookingStatus,
            { color: item.status === "pending" ? "#FFA500" : item.status === "approved" ? "#4CAF50" : "#F44336" },
          ]}
        >
          {item.status ? item.status.charAt(0).toUpperCase() + item.status.slice(1) : "Pending"}
        </Text>
      </View>

      <Text style={[styles.bookingClient, isDarkmode && styles.darkText]}>Client: {item.ownerName || "Anonymous"}</Text>

      <Text style={[styles.bookingService, isDarkmode && styles.darkText]}>
        Service: {item.service || "Not specified"}
      </Text>

      <Text style={[styles.bookingDetails, isDarkmode && styles.darkText]}>Pet: {item.petName || "Not specified"}</Text>

      {item.status === "pending" && (
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.approveButton, isDarkmode && styles.darkApproveButton]}
            onPress={() => handleBookingAction(item.id, "approved")}
          >
            <Text style={styles.buttonText}>Approve</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.declineButton, isDarkmode && styles.darkDeclineButton]}
            onPress={() => handleBookingAction(item.id, "declined")}
          >
            <Text style={styles.buttonText}>Decline</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  )

  return (
    <View style={[styles.container, isDarkmode && styles.darkContainer]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={isDarkmode ? "#fff" : "#333"} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Booking Requests</Text>
        <View style={{ width: 24 }} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, isDarkmode && styles.darkText]}>Loading bookings...</Text>
        </View>
      ) : bookings.length > 0 ? (
        <FlatList
          data={bookings}
          renderItem={renderBookingItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="calendar-outline" size={50} color={isDarkmode ? "#555" : "#ccc"} />
          <Text style={[styles.emptyText, isDarkmode && styles.darkText]}>No booking requests</Text>
          <Text style={[styles.emptySubtext, isDarkmode && styles.darkSubText]}>
            When pet owners book your services, they'll appear here
          </Text>
        </View>
      )}
    </View>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  darkHeader: {
    borderBottomColor: "#333",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    color: "#666",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 8,
  },
  listContainer: {
    padding: 16,
  },
  bookingCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: "#1E90FF",
  },
  darkBookingCard: {
    backgroundColor: "#333",
    borderLeftColor: "#1E90FF",
  },
  bookingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  bookingDate: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  bookingStatus: {
    fontSize: 14,
    fontWeight: "bold",
  },
  bookingClient: {
    fontSize: 15,
    color: "#333",
    marginBottom: 8,
  },
  bookingService: {
    fontSize: 15,
    color: "#333",
    marginBottom: 4,
  },
  bookingDetails: {
    fontSize: 15,
    color: "#333",
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  approveButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginRight: 8,
    alignItems: "center",
  },
  darkApproveButton: {
    backgroundColor: "#2E7D32",
  },
  declineButton: {
    backgroundColor: "#F44336",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginLeft: 8,
    alignItems: "center",
  },
  darkDeclineButton: {
    backgroundColor: "#C62828",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  darkText: {
    color: "#fff",
  },
  darkSubText: {
    color: "#aaa",
  },
})

export default BookingApprovalScreen

