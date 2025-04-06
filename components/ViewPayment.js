"use client"

import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native"
import { useState } from "react"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"

function ViewPayment({ route, navigation }) {
  const { hourlyRate = 0 } = route.params || {}
  const [activeTab, setActiveTab] = useState("upcoming")
  const { isDarkmode } = useTheme()

  const paymentData = {
    upcoming: [
      {
        id: "1",
        date: "2025-04-16",
        client: "Sarah Johnson",
        duration: "3 hours",
        amount: hourlyRate * 3,
        status: "Pending",
      },
      {
        id: "2",
        date: "2025-04-16",
        client: "Sarah Johnson",
        duration: "3 hours",
        amount: hourlyRate * 3,
        status: "Pending",
      },
      {
        id: "3",
        date: "2025-04-16",
        client: "Sarah Johnson",
        duration: "3 hours",
        amount: hourlyRate * 3,
        status: "Pending",
      },
    ],

    completed: [
      {
        id: "4",
        date: "2025-04-16",
        client: "Sarah Johnson",
        duration: "3 hours",
        amount: hourlyRate * 3,
        status: "Paid",
      },
      {
        id: "5",
        date: "2025-04-16",
        client: "Sarah Johnson",
        duration: "3 hours",
        amount: hourlyRate * 3,
        status: "Paid",
      },
      {
        id: "6",
        date: "2025-04-16",
        client: "Sarah Johnson",
        duration: "3 hours",
        amount: hourlyRate * 3,
        status: "Paid",
      },
    ],
  }

  const renderPaymentItem = ({ item }) => (
    <View style={[styles.paymentCard, isDarkmode && styles.darkPaymentCard]}>
      <View style={styles.paymentHeader}>
        <Text style={[styles.paymentDate, isDarkmode && styles.darkText]}>{item.date}</Text>
        <Text style={[styles.paymentStatus, { color: item.status === "Paid" ? "#4CAF50" : "#FFA500" }]}>
          {item.status}
        </Text>
      </View>

      <Text style={[styles.paymentClient, isDarkmode && styles.darkText]}>{item.client}</Text>
      <View style={styles.paymentDetails}>
        <Text style={[styles.paymentText, isDarkmode && styles.darkText]}> Duration: {item.duration}</Text>
        <Text style={[styles.paymentAmount, isDarkmode && styles.darkText]}>£ {item.amount.toFixed(2)}</Text>
      </View>
    </View>
  )

  const handleWithdraw = () => {
    console.log("You have Withdrawn Money from your Account")
  }

  return (
    <View style={[styles.container, isDarkmode && styles.darkContainer]}>
      <View style={styles.heading}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={isDarkmode ? "#fff" : "#333"} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Payment Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={[styles.rateContainer, isDarkmode && styles.darkRateContainer]}>
        <Text style={[styles.cardText, isDarkmode && styles.darkText]}>Current Hourly Rate: £{hourlyRate}/hr</Text>
      </View>

      {/* payment-related information */}

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === "upcoming" && styles.activeTab,
            isDarkmode && styles.darkTabButton,
            activeTab === "upcoming" && isDarkmode && styles.darkActiveTab,
          ]}
          onPress={() => setActiveTab("upcoming")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "upcoming" && styles.activeTabText,
              isDarkmode && styles.darkTabText,
              activeTab === "upcoming" && isDarkmode && styles.darkActiveTabText,
            ]}
          >
            Upcoming
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === "completed" && styles.activeTab,
            isDarkmode && styles.darkTabButton,
            activeTab === "completed" && isDarkmode && styles.darkActiveTab,
          ]}
          onPress={() => setActiveTab("completed")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "completed" && styles.activeTabText,
              isDarkmode && styles.darkTabText,
              activeTab === "completed" && isDarkmode && styles.darkActiveTabText,
            ]}
          >
            Completed
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={paymentData[activeTab]}
        renderItem={renderPaymentItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={[styles.emptyText, isDarkmode && styles.darkEmptyText]}> No {activeTab} payment</Text>
        }
      />

      <View style={[styles.summaryContainer, isDarkmode && styles.darkSummaryContainer]}>
        <Text style={[styles.summaryTitle, isDarkmode && styles.darkText]}>Payment Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={[styles.summartLabel, isDarkmode && styles.darkSummaryLabel]}>Total Completed: </Text>
          <Text style={[styles.summaryValue, isDarkmode && styles.darkText]}>
            £{paymentData.completed.reduce((sum, item) => sum + item.amount, 0).toFixed(2)}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={[styles.summartLabel, isDarkmode && styles.darkSummaryLabel]}>Total Upcoming: </Text>
          <Text style={[styles.summaryValue, isDarkmode && styles.darkText]}>
            £{paymentData.upcoming.reduce((sum, item) => sum + item.amount, 0).toFixed(2)}
          </Text>
        </View>

        {/* withdraw button section */}
        <TouchableOpacity style={styles.withdrawbutton} onPress={handleWithdraw}>
          <Text style={styles.withdrawbuttonText}>WithDraw Amount</Text>
        </TouchableOpacity>

        {/* Support Section */}
        <View style={styles.supportContainer}>
          <Text style={[styles.supportText, isDarkmode && styles.darkText]}>
            Need help with payment? <Text style={styles.supportLink}> Contact Support</Text>
          </Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginTop: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBlockStartColor: "#eee",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    padding: 15,
    textAlign: "center",
  },

  rateContainer: {
    padding: 16,
    backgroundColor: "#f8f9f9",
    margin: 16,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },

  rateText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },

  tabContainer: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  tabButton: {
    flex: 1,
    padding: 12,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#1E90FF",
  },

  activeTabText: {
    color: "#1E90FF",
    fontWeight: "600",
  },

  tabText: {
    fontSize: 16,
    color: "#666",
  },
  listContainer: {
    padding: 16,
  },

  paymentCard: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: "#1E90FF",
  },

  paymentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  paymentDate: {
    fontSize: 14,
    color: "#666",
  },

  paymentStatus: {
    fontSize: 14,
    fontWeight: "600",
  },

  paymentClient: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  paymentDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  paymentText: {
    fontSize: 14,
    fontWeight: "600",
  },

  paymentAmount: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 32,
    color: "#999",
    fontSize: 16,
  },

  summaryContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },

  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  summartLabel: {
    fontSize: 16,
    color: "#666",
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  withdrawbutton: {
    backgroundColor: "#1E90FF",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  withdrawbuttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },

  supportContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  supportText: {
    fontSize: 16,
    color: "#333",
  },

  supportLink: {
    color: "#FF6347",
    fontWeight: "bold",
  },
  // Dark mode styles
  darkContainer: {
    backgroundColor: "#121212",
  },
  darkText: {
    color: "white",
  },
  darkRateContainer: {
    backgroundColor: "#333",
  },
  darkPaymentCard: {
    backgroundColor: "#333",
    borderLeftColor: "#1E90FF",
  },
  darkTabButton: {
    borderBottomColor: "#555",
  },
  darkActiveTab: {
    borderBottomColor: "#1E90FF",
  },
  darkTabText: {
    color: "#aaa",
  },
  darkActiveTabText: {
    color: "#1E90FF",
  },
  darkEmptyText: {
    color: "#aaa",
  },
  darkSummaryContainer: {
    borderTopColor: "#555",
  },
  darkSummaryLabel: {
    color: "#aaa",
  },
})
export default ViewPayment


  