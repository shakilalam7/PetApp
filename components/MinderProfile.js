"use client"

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Modal,
  FlatList,
} from "react-native"
import { useState, useEffect } from "react"
import { useNavigation } from "@react-navigation/native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { Ionicons } from "@expo/vector-icons"
import { GestureHandlerRootView, Switch, TextInput } from "react-native-gesture-handler"
import { useTheme } from "./ThemeContent"
import { useAuth } from "./AuthContext"
import { Calendar } from "react-native-calendars"
import * as Location from 'expo-location';
import { getDatabase, ref, update, get } from "firebase/database";

const Tab = createBottomTabNavigator()

function HomeScreen() {
  const { isDarkmode } = useTheme()
  const navigation = useNavigation()
  const [selectedDate, setSelectedDate] = useState(null)
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedActivity, setSelectedActivity] = useState("")
  const [availableDates, setAvailableDates] = useState({})
  const [markedDates, setMarkedDates] = useState({})

  const activities = {
    "2025-04-15": "PetWalk with John",
    "2025-04-10": "Pet grooming appointment",
    "2025-04-16": "Pet sitting session",
  }

  useEffect(() => {
    const initialMarkedDates = Object.keys(activities).reduce((acc, date) => {
      acc[date] = {
        marked: true,
        dotColor: "red",
        activeOpacity: 0,
      }
      return acc
    }, {})
    setMarkedDates(initialMarkedDates)
  }, [])

  const onDayPress = (day) => {
    setSelectedDate(day.dateString)
    if (activities[day.dateString]) {
      setSelectedActivity(activities[day.dateString])
    } else {
      setSelectedActivity("No activity scheduled")
    }
    setModalVisible(true)
  }

  const handleAddAvailability = () => {
    if (selectedDate && !activities[selectedDate]) {
      const newAvailableDates = {
        ...availableDates,
        [selectedDate]: {
          marked: true,
          dotColor: "green",
        },
      }

      const newMarkedDates = {
        ...markedDates,
        [selectedDate]: {
          marked: true,
          dotColor: "green",
          activeOpacity: 0,
        },
      }

      setAvailableDates(newAvailableDates)
      setMarkedDates(newMarkedDates)
    }
    setModalVisible(false)
  }

  const combineMarkeddates = {
    ...markedDates,
    ...availableDates,
    ...(selectedDate && {
      [selectedDate]: {
        ...(markedDates[selectedDate] || availableDates[selectedDate] || {}),
        selected: true,
        dotColor: "green",
      },
    }),
  }

  const navigatetoViewPayment = () => {
    navigation.navigate("ViewPayment", {
      hourlyRate: 24,
    })
  }

  const navigateToApprovalScreen = () => {
    navigation.navigate("BookingApprovalScreen", {
      selectedDate,
      selectedActivity,
    })
  }

  const navigatetoReadReviews = () => {
    navigation.navigate("ReadReviews", {
      hourlyRate: 24,
    })
  }


  useEffect(() => {
    console.log("Theme changed in HomeScreen:", isDarkmode)
  }, [isDarkmode])

  return (
    <ScrollView style={[styles.scrollContainer, isDarkmode && styles.darkmodeContainer]}>
      {/* calender section */}
      <View style={styles.section}>
        <Text style={[styles.headings, isDarkmode && styles.darkTextHeader]}>Availability Calendar</Text>
        <View style={[styles.card, isDarkmode && styles.darkCardContainer]}>
          <Calendar
            key={isDarkmode ? "dark" : "light"}
            onDayPress={onDayPress}
            markedDates={combineMarkeddates}
            style={{
              ...styles.calender,
              backgroundColor: isDarkmode ? "#333" : "#fff",
            }}
            theme={{
              backgroundColor: isDarkmode ? "#333" : "#fff",
              calendarBackground: isDarkmode ? "#333" : "#fff",
              textSectionTitleColor: isDarkmode ? "#fff" : "#000",
              dayTextColor: isDarkmode ? "#fff" : "#000",
              todayTextColor: isDarkmode ? "#fff" : "#000",
              selectedDayTextColor: "#fff",
              monthTextColor: isDarkmode ? "#fff" : "#000",
              selectedDayBackgroundColor: "#1E90FF",
              arrowColor: isDarkmode ? "#fff" : "#000",
              textDisabledColor: isDarkmode ? "#444" : "#d9e1e8",
              dotColor: "#1E90FF",
              selectedDotColor: "#ffffff",
            }}
          />

          <Text style={[styles.selectedDateText, isDarkmode && styles.darkText]}>
            {selectedDate ? `Selected Date: ${selectedDate}` : "Select a date"}
          </Text>

          {/* section for bookings history */}
          <View style={styles.section}>
            <Text style={[styles.heading, isDarkmode && styles.darkTextHeader]}>Manage a Booking</Text>
            <View style={[styles.card, isDarkmode && styles.darkCardContainer]}>
              <Text style={[styles.cardText, isDarkmode && styles.darkText]}>View booking details here</Text>
              <TouchableOpacity style={styles.button} onPress={navigateToApprovalScreen}>
                <Text style={styles.buttonText}>View Bookings</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* section for payment history */}
          <View style={styles.section}>
            <Text style={[styles.heading, isDarkmode && styles.darkTextHeader]}>Payment History</Text>
            <View style={[styles.card, isDarkmode && styles.darkCardContainer]}>
              <Text style={[styles.cardText, isDarkmode && styles.darkText]}>View payment history here</Text>
              <TouchableOpacity style={styles.button} onPress={navigatetoViewPayment}>
                <Text style={styles.buttonText}>View Payments</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.heading, isDarkmode && styles.darkTextHeader]}>Reviews</Text>
            <View style={[styles.card, isDarkmode && styles.darkCardContainer]}>
              <Text style={[styles.cardText, isDarkmode && styles.darkText]}>Read Your Reviews by Owners</Text>
              <TouchableOpacity style={styles.button} onPress={navigatetoReadReviews}>
                <Text style={styles.buttonText}>Read Reviews</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* modal for activity details*/}
          <Modal
            visible={modalVisible}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.modalOver}>
              <View style={[styles.modalContainer, isDarkmode && styles.darkModalContainer]}>
                <Text style={[styles.modalTitle, isDarkmode && styles.darkText]}> Activity for {selectedDate}</Text>
                <Text style={[styles.modalText, isDarkmode && styles.darkText]}>{selectedActivity}</Text>

                {selectedActivity === "No activity scheduled" && (
                  <TouchableOpacity
                    style={[styles.closeButton, styles.addButton]}
                    onPress={() => {
                      handleAddAvailability()
                      setModalVisible(false)
                    }}
                  >
                    <Text style={styles.buttonText}>Add Availability</Text>
                  </TouchableOpacity>
                )}

                {/* button for the close button */}
                <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
                  <Text style={styles.buttonText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      </View>
    </ScrollView>
  )
}

function Search() {
  const [searchText, setSearchText] = useState("")
  const navigation = useNavigation()
  const { isDarkmode } = useTheme()

  return (
    <GestureHandlerRootView>
      <View style={[styles.Search_container, isDarkmode && styles.darkmodeContainer]}>
        <View style={[styles.searchBarContainer, isDarkmode && styles.darkSearchBarContainer]}>
          <Ionicons name="search" size={20} color={isDarkmode ? "white" : "gray"} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchBar, isDarkmode && styles.darkText]}
            placeholder="Search for pets, minders....."
            placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
            value={searchText}
            onChangeText={(texts) => setSearchText(texts)}
          ></TextInput>
        </View>

        <View style={styles.browseContainer}>
          <Text style={[styles.browseText, isDarkmode && styles.darkText]}>Browse</Text>
          <TouchableOpacity onPress={() => navigation.navigate("MinderProfile")} style={styles.arrowContainer}>
            <View style={styles.f_arrow}>
              <Ionicons name="chevron-forward" size={18} color="black" />
            </View>
          </TouchableOpacity>
        </View>

        {/* search cards*/}
        <ScrollView contentContainerStyle={styles.cardsContainer}>
          <TouchableOpacity style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}> Message</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}> Vet Check</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}> Share Details</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}> Review</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </GestureHandlerRootView>
  )
}

function Message() {
  const navigation = useNavigation()
  const [searchText, setSearchText] = useState("")
  const { isDarkmode } = useTheme()

  const messageData = [
    {
      id: "1",
      name: "Nissa",
      message: "Hey! How are you?",
      time: "1:20PM",
      avatar: require("../assets/image/dog.jpg"),
    },

    {
      id: "2",
      name: "Laptop",
      message: "Hey! Can i cancel my the Appointment",
      time: "2:30PM",
      avatar: require("../assets/image/minder.png"),
    },

    {
      id: "3",
      name: "Lina",
      message: "Hey! Are you still coming to pick up the Dog",
      time: "12:00PM",
      avatar: require("../assets/image/images.jpeg"),
    },
    {
      id: "4",
      name: "Ellen",
      message: "Hey! Thank you",
      time: "11:00AM",
      avatar: require("../assets/image/cute_dog.png"),
    },
  ]

  const filteredMessage = messageData.filter(
    (item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.name.toLowerCase().includes(searchText.toLowerCase()),
  )

  const renderMessageItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.messageItem, isDarkmode && styles.darkMessageItem]}
      onPress={() => navigation.navigate("Chat", { name: item.name, avatar: item.avatar })}
    >
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.messageContent}>
        <Text style={[styles.name, isDarkmode && styles.darkText]}>{item.name}</Text>
        <Text style={[styles.message, isDarkmode && styles.darkMessageText]}>{item.message}</Text>
      </View>
      <Text style={[styles.time, isDarkmode && styles.darkMessageText]}>{item.time}</Text>
    </TouchableOpacity>
  )

  return (
    <View style={[styles.messageContainer, isDarkmode && styles.darkmodeContainer]}>
      {/* search bar */}
      <View style={[styles.searchBarContainers, isDarkmode && styles.darkSearchBarContainer]}>
        <Ionicons name="search" size={20} color={isDarkmode ? "white" : "gray"} style={styles.searchIcons} />
        <TextInput
          style={[styles.searchBar, isDarkmode && styles.darkText]}
          placeholder="Search message..."
          placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
          value={searchText}
          onChangeText={(texts) => setSearchText(texts)}
        />
      </View>

      {/* Message List */}
      <FlatList
        data={filteredMessage}
        keyExtractor={(item) => item.id}
        renderItem={renderMessageItem}
        contentContainerStyle={styles.messageList}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

function User() {
  const navigation = useNavigation()
  const { isDarkmode } = useTheme()
  const { currentUser } = useAuth()
  const [modalVisible, setModalVisible] = useState(false)
  const [isPaymentmodalVisible, setPaymentModalVisible] = useState(false)
  const [IsLiveGPSOn, setIsLiveGPSOn] = useState(false)
  const [selectedCurrency, setSelectedCurrency] = useState({
    symbol: "£",
    name: "Currency",
  })


  const [selectedPayment, setSelectedPayment] = useState({
    symbols: "💳",
    names: "Payment",
  })

  const payCard = [
    { names: 'Visa', symbols:  "💳"},
    { names: 'MasterCard', symbols:  "💳"},
    { names: 'Paypal', symbols:  "💷"},
    { names: 'Voucher', symbols:  "🧾"},
  ]

  const handleSelectedPayment = (payMethod) => {
    setSelectedPayment(payMethod)
    setPaymentModalVisible(false)
  }

  const currencies = [
    { symbol: "￡", name: "GPB" },
    { symbol: "﹩", name: "USD" },
    { symbol: "¥", name: "JPY" },
    { symbol: "$", name: "AUD" },
    { symbol: "$", name: "CAD" },
  ]

  const handleSelectedCurrency = (currency) => {
    setSelectedCurrency(currency)
    setModalVisible(false)
  }


  useEffect(() => {
    if (currentUser) {
      const database = getDatabase()
      const userRef = ref(database, `users/${currentUser.uid}`)
      

      get(userRef).then((snapshot) => {
        if (snapshot.exists()) {
          const userData = snapshot.val()
          setIsLiveGPSOn(userData.locationSharingEnabled === true)
        }
      }).catch(error => {
        console.log("Error getting location sharing preference:", error)
      })
    }
  }, [currentUser])

  const toggleLocationSharing = (newValue) => {
    setIsLiveGPSOn(newValue)
    

    if (currentUser) {
      const database = getDatabase()
      const userRef = ref(database, `users/${currentUser.uid}`)
      
      update(userRef, {
        locationSharingEnabled: newValue
      }).then(() => {
        console.log("Updated location sharing preference:", newValue)
        

        if (newValue) {
          Location.requestForegroundPermissionsAsync().then(({ status }) => {
            if (status === 'granted') {
              Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
              }).then(location => {
                update(userRef, {
                  location: {
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                  },
                  lastLocationUpdate: new Date().toISOString(),
                })
                console.log("Updated location after enabling sharing")
              }).catch(error => {
                console.log("Error getting location:", error)
              })
            } else {
              Alert.alert(
                "Location Permission Required", 
                "To share your location with pet owners, please enable location permissions.",
                [
                  { text: "OK" }
                ]
              )

              setIsLiveGPSOn(false)
            }
          }).catch(error => {
            console.log("Error requesting location permission:", error)

            setIsLiveGPSOn(false)
          })
        }
      }).catch(error => {
        console.log("Error updating location sharing preference:", error)

        setIsLiveGPSOn(!newValue)
      })
    }
  }



  return (
    <ScrollView contentContainerStyle={styles.cardsContainer}>
      <GestureHandlerRootView>
        <View style={[styles.userContainer, isDarkmode && styles.darkmodeContainer]}>
          {/* add a profile image */}
          <Image source={require("../assets/image/cute_cartoon.jpg")} style={styles.profileImage} />

          {/* display the updated fields */}
          <TouchableOpacity onPress={() => navigation.push("MindersEditPage")} style={styles.editbutton}>
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>

        <View style={styles.section}>
            <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>Booking Preferences</Text>

             <TouchableOpacity
                style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}
                  onPress={() => setPaymentModalVisible(true)}
                >
                <Ionicons name="wallet-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
                    <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Payment Method</Text>
                      <Text style={[styles.symbolOptions, isDarkmode && styles.darkText]}>{selectedPayment.symbols}</Text>
                </TouchableOpacity>
            
                  <Modal
                    visible={isPaymentmodalVisible}
                    animationType="slide"
                    transparent={true}
                    onRequestClose={() => setPaymentModalVisible(false)}
                  >
                  <View style={styles.modalOver}>
                    <View style={[styles.modalContainer, isDarkmode && styles.darkModalContainer]}>
                      <Text style={[styles.modalTitle, isDarkmode && styles.darkText]}> Select Method</Text>
            
                    <FlatList
                      data={payCard}
                      keyExtractor={(item) => item.names}
                      renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[styles.currencyItem, isDarkmode && styles.darkCurrencyItem]}
                        onPress={() => handleSelectedPayment(item)}
                        >
                      <Text style={[styles.currencyText, isDarkmode && styles.darkText]}>
                        {item.symbols} {item.names}
                      </Text>
                        </TouchableOpacity>
                          )}
                        />
                      <TouchableOpacity style={styles.closeButton} onPress={() => setPaymentModalVisible(false)}>
                        <Text style={styles.closeButtonText}>Close</Text>
                          </TouchableOpacity>
                          </View>
                        </View>
                    </Modal>


            <TouchableOpacity
              style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}
              onPress={() => setModalVisible(true)}
            >
              <Ionicons name="cash-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Currency</Text>
              <Text style={[styles.symbolOption, isDarkmode && styles.darkText]}>{selectedCurrency.symbol}</Text>
            </TouchableOpacity>

            <Modal
              visible={modalVisible}
              animationType="slide"
              transparent={true}
              onRequestClose={() => setModalVisible(false)}
            >
              <View style={styles.modalOver}>
                <View style={[styles.modalContainer, isDarkmode && styles.darkModalContainer]}>
                  <Text style={[styles.modalTitle, isDarkmode && styles.darkText]}> Select Currency</Text>

                  <FlatList
                    data={currencies}
                    keyExtractor={(item) => item.name}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[styles.currencyItem, isDarkmode && styles.darkCurrencyItem]}
                        onPress={() => handleSelectedCurrency(item)}
                      >
                        <Text style={[styles.currencyText, isDarkmode && styles.darkText]}>
                          {item.symbol} {item.name}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                  <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
                    <Text style={styles.closeButtonText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          </View>

          <View style={styles.sections}>
            <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>Contact Preferences</Text>
            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="mail-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Marketing Preferences</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sections}>
            <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>Preferences</Text>
            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="alarm-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Reminder</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="location-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Live GPS</Text>
              <View style={styles.toggleOption}>
                
                <Switch
                  value={IsLiveGPSOn}
                  onValueChange={toggleLocationSharing}
                  trackColor={{ false: "#ccc", true: "#1E90FF" }}
                  thumbColor={IsLiveGPSOn ? "#fff" : "#666"}
                />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.sections}>
            <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>More</Text>
            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="help-circle-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>FAQ</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="book-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>History</Text>
            </TouchableOpacity>
          </View>
        </View>
      </GestureHandlerRootView>
    </ScrollView>
  )
}

function Settings() {
  const navigation = useNavigation()
  const { isDarkmode, toggleTheme } = useTheme()
  const [notificationsOn, setNotificationOn] = useState(false)
  const { signOut } = useAuth()

  const toggleNotifications = () => {
    setNotificationOn(!notificationsOn)
  }

  const handlesignOut = () => {
    if (signOut) {
      signOut()
    }
    navigation.replace("Login")
  }

  const handleAppearance = () => {
    toggleTheme()
  }
  return (
    <View style={[styles.settingsContainer, isDarkmode && styles.darkmodeContainer]}>
      <Text style={[styles.settingsHeader, isDarkmode && styles.darkTextHeader]}>Settings</Text>

      <TouchableOpacity
        style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}
        onPress={toggleNotifications}
      >
        <Ionicons
          name={notificationsOn ? "notifications" : "notifications-off"}
          size={24}
          color={isDarkmode ? "white" : "black"}
        ></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Notification</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}
        onPress={handleAppearance}
      >
        <Ionicons name={isDarkmode ? "sunny" : "moon"} size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Appearance</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="chatbubble-ellipses-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Feedback</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="alarm-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Reminder</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="lock-closed-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Privacy & Security</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="help-circle-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Help & Support</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="cog-outline" size={24} color={isDarkmode ? "white" : "black"}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>System Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}
        onPress={handlesignOut}
      >
        <Ionicons name="log-out-outline" size={24} color="#E63946"></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  )
}

export default function MinderProfile() {
  const navigation = useNavigation()
  const colorScheme = useColorScheme()
  const { currentUser } = useAuth()
  const { isDarkmode } = useTheme()

  useEffect(() => {
    if (!currentUser) {
      navigation.replace("Login")
    }
  }, [currentUser, navigation])


  useEffect(() => {
    let locationSubscription = null;
    
    const startLocationTracking = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log("Location permission denied");
        return;
      }
      
      try {
        const database = getDatabase();
        const userRef = ref(database, `users/${currentUser.uid}`);
        const snapshot = await get(userRef);
        
        if (snapshot.exists()) {
          const userData = snapshot.val();
          
          if (userData.locationSharingEnabled === true) {
            locationSubscription = await Location.watchPositionAsync(
              {
                accuracy: Location.Accuracy.Balanced,
                timeInterval: 5 * 60 * 1000,
                distanceInterval: 100,
              },
              (location) => {
                update(userRef, {
                  location: {
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                  },
                  lastLocationUpdate: new Date().toISOString(),
                }).then(() => {
                  console.log("Updated minder location in background");
                }).catch(error => {
                  console.log("Error updating location:", error);
                });
              }
            );
          }
        }
      } catch (error) {
        console.log("Error setting up location tracking:", error);
      }
    };
    
    if (currentUser) {
      startLocationTracking();
    }
    
    return () => {
      if (locationSubscription) {
        locationSubscription.remove();
      }
    };
  }, [currentUser]);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline"
          } else if (route.name === "Search") {
            iconName = focused ? "search" : "search-outline"
          } else if (route.name === "Message") {
            iconName = focused ? "chatbubble" : "chatbubble-outline"
          } else if (route.name === "User") {
            iconName = focused ? "person" : "person-outline"
          } else if (route.name === "Settings") {
            iconName = focused ? "settings" : "settings-outline"
          }

          return <Ionicons name={iconName} size={size} color={color} />
        },

        tabBarActiveTintColor: isDarkmode ? "#EC9706" : "purple",
        tabBarInactiveTintColor: isDarkmode ? "lightgrey" : "grey",
        tabBarStyle: {
          backgroundColor: isDarkmode ? "#1E1E1E" : "#fff",
          height: 60,
          paddingBottom: 5,
        },

        headerStyle: {
          backgroundColor: isDarkmode ? "#121212" : "white",
        },
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
          color: isDarkmode ? "white" : "black",
        },

        headerRight: () => (
          <TouchableOpacity>
            <Image style={styles.userImage} source={require("../assets/image/icon.png")} />
          </TouchableOpacity>
        ),
      })}
    >
      {/* buttom tab names  */}
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Welcome" }} />
      <Tab.Screen name="Search" component={Search} />
      <Tab.Screen name="Message" component={Message} />
      <Tab.Screen name="User" component={User} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5F2",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 10,
  },

  section: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "600",
    color: "#333",
    marginBottom: 25,
    textAlign: "center",
  },

  headings: {
    fontSize: 22,
    fontWeight: "600",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
    top: 12,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    padding: 20,
  },

  calender: {
    marginTop: 10,
    borderRadius: 10,
    overflow: "hidden",
  },

  selectedDateText: {
    marginTop: 15,
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },

  cardText: {
    fontSize: 16,
    color: "#555",
    marginBottom: 10,
    paddingBottom: 15,
    fontWeight: "bold",
    textAlign: "center",
  },

  button: {
    backgroundColor: "#1E90FF",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },

  currencySymbol: {
    maginLeft: "auto",
    fontSize: 18,
    fontWeight: "bold",
  },
  modalOver: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  darkModalContainer: {
    backgroundColor: "#333",
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  currencyItem: {
    padding: 15,
    borderBottomColor: "#ddd",
    borderBottomWidth: 1,
  },
  darkCurrencyItem: {
    borderBottomColor: "#555",
  },
  currencyText: {
    fontSize: 15,
  },

  closeButton: {
    marginTop: 20,
    alignSelf: "center",
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
  symbolOption: {
    flexDirection: "row",
    left: 240,
  },

  symbolOptions:{
    flexDirection: "row",
    left: 180,
  },

  editText: {
    color: "white",
    fontWeight: "bold",
  },

  toggleOption: {
    left: 200,
  },

  messageContainer: {
    flex: 1,
    backgroundColor: "white",
  },

  searchBarContainers: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F5F2",
    padding: 10,
    borderRadius: 10,
    margin: 10,
    borderWidth: 1,
    borderColor: "gray",
  },

  searchIcon: {
    marginRight: 10,
  },

  searchBar: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },

  messageList: {
    paddingHorizontal: 10,
  },

  messageItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },

  messageContent: {
    flexGrow: 1,
    flexShrink: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  message: {
    color: "gray",
  },

  time: {
    fontStyle: "italic",
  },


  userContainer: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 10,
    borderWidth: 4,
    borderColor: "#1E90FF",
  },
  bio: {
    fontSize: 14,
    color: "gray",
    marginTop: 5,
  },
  username: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },
  editbutton: {
    backgroundColor: "#1E90FF",
    borderRadius: 50,
    padding: 10,
    top: 15,
    marginBottom: 35,
  },
  editText: {
    color: "white",
  },
  userOptions: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "white",
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 8, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  sections: {
    width: "100%",
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#444",
    marginBottom: 10,
  },
  toggleOption: {
    left: 200,
  },
  userImage: {
    resizeMode: "contain",
    height: 40,
    width: 70,
    right: 10,
  },

  cardContainer: {
    width: "90%",
    backgroundColor: "rgba(182, 179, 179, 0.4)",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },

  petzoneText: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 20,
    top: -1,
    marginBottom: 17,
    color: "black",
  },

  images: {
    justifyContent: "space-between",
  },

  petRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  petItem: {
    alignItems: "center",
  },

  cardsImage: {
    width: 130,
    height: 120,
    borderRadius: 50,
    marginBottom: 5,
    backgroundColor: "#F8F5F2",
  },

  addPetImage: {
    width: 130,
    height: 120,
    borderRadius: 50,
    marginBottom: 5,
    backgroundColor: "#F8F5F2",
    borderWidth: 2,
    borderColor: "#CCC",
  },

  bookingContainer: {
    width: "90%",
    backgroundColor: "rgba(182, 179, 179, 0.4)",
    borderRadius: 12,
    marginBottom: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },

  mybookingText: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 20,
    marginBottom: 10,
    color: "#333",
  },
  bookingCard: {
    backgroundColor: "#EC9706",
    borderRadius: 8,
    padding: 15,
    marginVertical: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  bookingDate: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#444",
  },

  bookingDetail: {
    fontSize: 16,
    color: "#666",
  },

  scrollContainer: {
    flex: 2,
  },

  Search_container: {
    flex: 1,
    backgroundColor: "#F8F5F2",
    padding: 20,
  },
  searchBar: {
    flex: 1,
    fontSize: 16,
  },

  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F5F2",
    padding: 10,
    borderRadius: 10,
    margin: -5,
    borderWidth: 1,
    borderColor: "gray",
  },

  searchIcon: {
    marginRight: 10,
  },

  searchtabText: {
    fontSize: 18,
    color: "blue",
    marginTop: 10,
  },
  browseContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    justifyContent: "space-between",
  },
  browseText: {
    fontWeight: "bold",
    fontSize: 17,
    color: "#333",
  },
  arrowContainer: {
    padding: 8,
    backgroundColor: "#FFD700",
    borderRadius: 50,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  cardsContainer: {
    marginTop: 0,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  searchCard: {
    width: "40%",
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 15,
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#444",
    textAlign: "center",
  },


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
    backgroundColor: "#rgba(164, 162, 158, 0.4)",
  },

  darkmodeContainer: {
    backgroundColor: "#121212",
  },
  darkText: {
    color: "white",
  },
  darkTextHeader: {
    color: "white",
  },
  darkCardContainer: {
    backgroundColor: "rgba(60, 60, 60, 0.6)",
  },
  darkSearchBarContainer: {
    backgroundColor: "#333",
    borderColor: "#555",
  },
  darkSearchCard: {
    backgroundColor: "#333",
  },
  darkUserOptions: {
    backgroundColor: "#333",
  },
  darkSettingsOptions: {
    backgroundColor: "#333",
  },
  darkMessageItem: {
    backgroundColor: "#333",
  },
  darkMessageText: {
    color: "#aaa",
  },
  darkModalContainer: {
    backgroundColor: "#333",
  },
  darkCurrencyItem: {
    borderBottomColor: "#555",
  },
})


