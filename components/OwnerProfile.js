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
  ActivityIndicator,
  Alert,
} from "react-native"
import { useState, useEffect } from "react"
import { useNavigation } from "@react-navigation/native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { Ionicons } from "@expo/vector-icons"
import { GestureHandlerRootView, Switch, TextInput } from "react-native-gesture-handler"
import { useTheme } from "./ThemeContent"
import { Appearance } from "react-native"
import { useAuth } from "./AuthContext"
import { getDatabase, ref, onValue, remove } from "firebase/database"

const Tab = createBottomTabNavigator()

function HomeScreen() {
  const { isDarkmode } = useTheme()
  const navigation = useNavigation()
  const { currentUser } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [userPets, setUserPets] = useState([])
  const [loadingPets, setLoadingPets] = useState(true)
  const [deletingBookingId, setDeletingBookingId] = useState(null)

  // Fetch user's pets
  useEffect(() => {
    if (!currentUser) return

    const fetchUserPets = () => {
      setLoadingPets(true)
      const database = getDatabase()
      const petsRef = ref(database, `users/${currentUser.uid}/pets`)

      onValue(
        petsRef,
        (snapshot) => {
          if (snapshot.exists()) {
            const petsData = snapshot.val()
            let petsArray = []

            // Handle both array and object formats
            if (Array.isArray(petsData)) {
              petsArray = petsData.filter((pet) => pet !== null)
            } else {
              petsArray = Object.keys(petsData).map((key) => ({
                id: key,
                ...petsData[key],
              }))
            }

            setUserPets(petsArray)
          } else {
            // No pets found
            setUserPets([])
          }
          setLoadingPets(false)
        },
        (error) => {
          console.error("Error fetching pets:", error)
          setLoadingPets(false)
        },
      )
    }

    fetchUserPets()
  }, [currentUser])

  // Fetch bookings for the current user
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

            // Filter bookings for this owner
            Object.keys(bookingsData).forEach((bookingId) => {
              const booking = bookingsData[bookingId]
              if (booking.ownerId === currentUser.uid) {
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
          setLoading(false)
        },
      )
    }

    fetchBookings()
  }, [currentUser])

  // Function to handle booking deletion
  const handleDeleteBooking = (bookingId) => {
    Alert.alert("Delete Booking", "Are you sure you want to delete this booking?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => confirmDeleteBooking(bookingId),
      },
    ])
  }

  const confirmDeleteBooking = async (bookingId) => {
    if (!currentUser) {
      Alert.alert("Error", "You must be logged in to delete a booking")
      return
    }

    try {
      setDeletingBookingId(bookingId)
      const database = getDatabase()
      const bookingRef = ref(database, `bookings/${bookingId}`)

      await remove(bookingRef)

      // Booking will be removed from the list automatically due to the onValue listener
      Alert.alert("Success", "Booking has been deleted")
    } catch (error) {
      console.error("Error deleting booking:", error)
      Alert.alert("Error", "Failed to delete booking. Please try again.")
    } finally {
      setDeletingBookingId(null)
    }
  }

  // Function to render pet items
  const renderPetItem = (pet, index) => (
    <TouchableOpacity
      key={pet.id || index}
      onPress={() =>
        navigation.navigate("PetDetails", {
          petId: pet.id,
          petName: pet.petName || pet.name,
          petImage: pet.petImage || pet.image,
          petAge: pet.petAge || pet.age,
          petWeight: pet.petWeight || pet.weight,
          petGender: pet.petGender || pet.gender,
          petDescription: pet.petDescription || pet.description,
        })
      }
      style={styles.viewPetProfile}
    >
      <View style={styles.petItem}>
        <Image
          style={styles.cardsImage}
          source={pet.petImage ? { uri: pet.petImage } : require("../assets/image/cute_dog.png")}
        />
        <Text style={[styles.cardText, isDarkmode && styles.darkText]}>{pet.petName || pet.name || "Unnamed Pet"}</Text>
      </View>
    </TouchableOpacity>
  )

  // Render booking item with swipe-to-delete
  const renderBookingItem = (booking) => (
    <View key={booking.id} style={[styles.bookingCard, isDarkmode && styles.darkBookingCard]}>
      <TouchableOpacity
        style={styles.bookingCardContent}
        onPress={() =>
          navigation.navigate("BookingScreen", {
            bookingId: booking.id,
            viewOnly: true,
            bookingData: booking,
          })
        }
      >
        <View style={styles.bookingInfo}>
          <Text style={[styles.bookingDate, isDarkmode && styles.darkText]}>
            Date: {booking.date || "Not specified"}
          </Text>
          <Text style={[styles.bookingDetail, isDarkmode && styles.darkText]}>
            {booking.petName}: {booking.time || "Scheduled time"}
          </Text>
          <Text style={[styles.bookingStatus, getStatusStyle(booking.status)]}>
            Status: {booking.status ? booking.status.charAt(0).toUpperCase() + booking.status.slice(1) : "Pending"}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.deleteBookingButton}
          onPress={(e) => {
            e.stopPropagation()
            handleDeleteBooking(booking.id)
          }}
          disabled={deletingBookingId === booking.id}
        >
          {deletingBookingId === booking.id ? (
            <ActivityIndicator size="small" color="#FF3B30" />
          ) : (
            <Ionicons name="trash-outline" size={20} color="#FF3B30" />
          )}
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  )

  // Helper function to get status style
  const getStatusStyle = (status) => {
    if (status === "approved") {
      return [styles.statusText, styles.approvedStatus]
    } else if (status === "declined") {
      return [styles.statusText, styles.declinedStatus]
    } else {
      return [styles.statusText, styles.pendingStatus]
    }
  }

  return (
    <ScrollView style={[styles.scrollContainer, isDarkmode && styles.darkmodeContainer]}>
      {/* pet section */}
      <View style={[styles.container, isDarkmode && styles.darkmodeContainer]}>
        <View style={[styles.cardContainer, isDarkmode && styles.darkCardContainer]}>
          <Text style={[styles.petzoneText, isDarkmode && styles.darkTextHeader]}>My Pets</Text>

          {/* Pet Cards */}
          {loadingPets ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#1E90FF" />
              <Text style={[styles.loadingText, isDarkmode && styles.darkText]}>Loading pets...</Text>
            </View>
          ) : (
            <View style={styles.images}>
              {userPets.length > 0 ? (
                <View>
                  {/* First row of pets */}
                  <View style={styles.petRow}>
                    {userPets.slice(0, 2).map((pet, index) => renderPetItem(pet, index))}
                  </View>

                  {/* Second row of pets if needed */}
                  {userPets.length > 2 && (
                    <View style={styles.petRow}>
                      {userPets.slice(2, 4).map((pet, index) => renderPetItem(pet, index + 2))}
                    </View>
                  )}
                </View>
              ) : (
                <View style={styles.noPetsContainer}>
                  <Text style={[styles.noPetsText, isDarkmode && styles.darkText]}>
                    No pets added yet. Add your first pet!
                  </Text>
                </View>
              )}

              {/* Add Pet Button - Always show at the end */}
              <View style={styles.petRow}>
                <TouchableOpacity onPress={() => navigation.navigate("AddPet")} style={styles.viewPetProfile}>
                  <View style={styles.petItem}>
                    <Image
                      style={styles.cardsImage}
                      source={require("../assets/image/plus-sign-vector-icon-removebg-preview.png")}
                    />
                    <Text style={[styles.cardText, isDarkmode && styles.darkText]}>Add Pet</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        <View style={[styles.bookingContainer, isDarkmode && styles.darkCardContainer]}>
          <Text style={[styles.mybookingText, isDarkmode && styles.darkTextHeader]}>My Bookings</Text>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#1E90FF" />
              <Text style={[styles.loadingText, isDarkmode && styles.darkText]}>Loading bookings...</Text>
            </View>
          ) : bookings.length > 0 ? (
            bookings.map((booking) => renderBookingItem(booking))
          ) : (
            <View style={[styles.bookingCard, isDarkmode && styles.darkBookingCard]}>
              <Text style={[styles.bookingDate, isDarkmode && styles.darkText]}>No bookings yet</Text>
            </View>
          )}

          <TouchableOpacity onPress={() => navigation.navigate("BookingScreen")}>
            <View style={[styles.bookingCard, isDarkmode && styles.darkBookingCard]}>
              <Text style={[styles.bookingDate, isDarkmode && styles.darkText]}>Add Booking</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )
}

function Search() {
  const [searchText, setSearchText] = useState("")
  const navigation = useNavigation()
  const { isDarkmode } = useTheme()

  // Add this array of card data
  const cardData = [
    {
      id: "add-pet",
      title: "Add Pet",
      image: require("../assets/image/cute_dog.png"),
      onPress: () => navigation.navigate("AddPet"),
    },
    {
      id: "add-booking",
      title: "Add Booking",
      image: require("../assets/image/cute_dog.png"),
      onPress: () => navigation.navigate("BookingScreen"),
    },
    {
      id: "available-minders",
      title: "Available Minders",
      image: require("../assets/image/cute_dog.png"),
      onPress: () => navigation.navigate("AvailableMinders"),
    },
    {
      id: "messages",
      title: "Messages",
      image: require("../assets/image/cute_dog.png"),
      onPress: () => navigation.navigate("Message"),
    },
    {
      id: "profile",
      title: "Profile",
      image: require("../assets/image/cute_dog.png"),
      onPress: () => navigation.navigate("User"),
    },
    {
      id: "rate-minder",
      title: "Rate Minder",
      image: require("../assets/image/cute_dog.png"),
      onPress: () =>
        navigation.navigate("RateReviewScreen", { minderId: "sample-minder-id", minderName: "Rate Your Minder" }),
    },
    {
      id: "settings",
      title: "Settings",
      image: require("../assets/image/cute_dog.png"),
      onPress: () => navigation.navigate("Settings"),
    },
  ]

  // Filter cards based on search text
  const filteredCards = cardData.filter((card) => card.title.toLowerCase().includes(searchText.toLowerCase()))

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
          />
        </View>

        <View style={styles.browseContainer}>
          <Text style={[styles.browseText, isDarkmode && styles.darkText]}>Browse</Text>
          <TouchableOpacity style={styles.arrowContainer}>
            <View style={styles.f_arrow}>
              <Ionicons name="chevron-forward" size={18} color="black" />
            </View>
          </TouchableOpacity>
        </View>

        {/* search cards*/}
        <ScrollView contentContainerStyle={styles.cardsContainer}>
          {filteredCards.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={[styles.searchCard, isDarkmode && styles.darkSearchCard]}
              onPress={card.onPress}
            >
              <Image style={styles.cardImage} source={card.image} />
              <Text style={[styles.cardTitle, isDarkmode && styles.darkText]}>{card.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </GestureHandlerRootView>
  )
}

function Message() {
  const navigation = useNavigation();
  const { isDarkmode } = useTheme();
  const { currentUser } = useAuth();
  
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  
  useEffect(() => {
    if (!currentUser) return;
    
    const database = getDatabase();
    const conversationsRef = ref(database, `users/${currentUser.uid}/conversations`);
    
    const unsubscribe = onValue(conversationsRef, (snapshot) => {
      if (snapshot.exists()) {
        const conversationsData = snapshot.val();
        const conversationsList = Object.keys(conversationsData).map(key => ({
          id: key,
          ...conversationsData[key],
          // Convert timestamp to Date object if it exists
          lastMessageTimestamp: conversationsData[key].lastMessageTimestamp 
            ? new Date(conversationsData[key].lastMessageTimestamp) 
            : new Date()
        }));
        
        // Sort conversations by timestamp (most recent first)
        conversationsList.sort((a, b) => b.lastMessageTimestamp - a.lastMessageTimestamp);
        
        setConversations(conversationsList);
      } else {
        setConversations([]);
      }
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [currentUser]);
  
  // Filter conversations based on search text
  const filteredConversations = conversations.filter(conversation => 
    conversation.otherUserName.toLowerCase().includes(searchText.toLowerCase())
  );
  
  const navigateToChat = (conversation) => {
    navigation.navigate("Chat", {
      name: conversation.otherUserName,
      recipientId: conversation.otherUserId,
      // Use a default avatar if none is provided
      avatar: conversation.otherUserAvatar ? { uri: conversation.otherUserAvatar } : require("../assets/image/placeholder-user.jpg")
    });
  };
  
  const renderConversationItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.messageItem, isDarkmode && styles.darkMessageItem]}
      onPress={() => navigateToChat(item)}
    >
      <Image 
        source={item.otherUserAvatar ? { uri: item.otherUserAvatar } : require("../assets/image/placeholder-user.jpg")} 
        style={styles.avatar} 
      />
      <View style={styles.messageContent}>
        <Text style={[styles.name, isDarkmode && styles.darkText]}>{item.otherUserName}</Text>
        <Text style={[styles.message, isDarkmode && styles.darkMessageText]} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      <Text style={[styles.time, isDarkmode && styles.darkMessageText]}>
        {formatTime(item.lastMessageTimestamp)}
      </Text>
      
      {item.unreadCount > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadBadgeText}>{item.unreadCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
  
  // Format timestamp to readable time
  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    
    const date = new Date(timestamp);
    const now = new Date();
    
    // If today, show time
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    // If this year, show month and day
    if (date.getFullYear() === now.getFullYear()) {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
    
    // Otherwise show date
    return date.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <View style={[styles.messageContainer, isDarkmode && styles.darkmodeContainer]}>
      {/* search bar */}
      <View style={[styles.searchBarContainers, isDarkmode && styles.darkSearchBarContainer]}>
        <Ionicons name="search" size={20} color={isDarkmode ? "white" : "gray"} style={styles.searchIcons} />
        <TextInput
          style={[styles.searchBar, isDarkmode && styles.darkText]}
          placeholder="Search messages..."
          placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Message List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={isDarkmode ? "#ffffff" : "#007AFF"} />
          <Text style={[styles.loadingText, isDarkmode && styles.darkText]}>Loading conversations...</Text>
        </View>
      ) : filteredConversations.length > 0 ? (
        <FlatList
          data={filteredConversations}
          keyExtractor={(item) => item.id}
          renderItem={renderConversationItem}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="chatbubble-ellipses-outline" size={60} color={isDarkmode ? "#555" : "#ccc"} />
          <Text style={[styles.emptyText, isDarkmode && styles.darkText]}>No conversations yet</Text>
          <Text style={[styles.emptySubtext, isDarkmode && styles.darkSubtext]}>
            Start a conversation by finding users
          </Text>
          
          <TouchableOpacity 
            style={styles.findUsersButton}
            onPress={() => navigation.navigate("FindUsers")}
          >
            <Text style={styles.findUsersButtonText}>Find Users</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function User({}) {
  const navigation = useNavigation()
  const { isDarkmode } = useTheme()
  const [modalVisible, setModalVisible] = useState(false)
  const [isPaymentmodalVisible, setPaymentModalVisible] = useState(false)
  const [IsLiveGPSOn, setIsLiveGPSOn] = useState(false)
  const toggleSwitch = () => setIsLiveGPSOn((previousState) => !previousState)
  const [selectedCurrency, setSelectedCurrency] = useState({
    symbol: "£",
    name: "Currency",
  })

  const [selectedPayment, setSelectedPayment] = useState({
    symbols: "💳",
    names: "Payment",
  })

  const payCard = [
    { names: "Visa", symbols: "💳" },
    { names: "MasterCard", symbols: "💳" },
    { names: "Paypal", symbols: "💷" },
    { names: "Voucher", symbols: "🧾" },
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

  return (
    <ScrollView contentContainerStyle={styles.cardsContainer}>
      <GestureHandlerRootView>
        <View style={[styles.userContainer, isDarkmode && styles.darkmodeContainer]}>
          {/* add a profile image */}
          <Image source={require("../assets/image/cute_cartoon.jpg")} style={styles.profileImage} />

          {/* Edit profile button */}
          <TouchableOpacity onPress={() => navigation.push("EditProfile")} style={styles.editbutton}>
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
              <Ionicons name="cash-outline" size={24} color={isDarkmode ? "white" : "black"} />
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
                  <Text style={[styles.modalTitle, isDarkmode && styles.darkText]}>Select Currency</Text>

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

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>Contact Preferences</Text>
            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="mail-outline" size={24} color={isDarkmode ? "white" : "black"} />
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Marketing Preferences</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>Preferences</Text>
            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="alarm-outline" size={24} color={isDarkmode ? "white" : "black"} />
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Reminder</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="location-outline" size={24} color={isDarkmode ? "white" : "black"} />
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Live GPS</Text>
              <View style={styles.toggleOption}>
                <Switch
                  value={IsLiveGPSOn}
                  onValueChange={toggleSwitch}
                  trackColor={{ false: "#ccc", true: "#1E90FF" }}
                  thumbColor={IsLiveGPSOn ? "#fff" : "#666"}
                />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, isDarkmode && styles.darkText]}>More</Text>
            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="help-circle-outline" size={24} color={isDarkmode ? "white" : "black"} />
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>FAQ</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.userOptions, isDarkmode && styles.darkUserOptions]}>
              <Ionicons name="book-outline" size={24} color={isDarkmode ? "white" : "black"} />
              <Text style={[styles.optionText, isDarkmode && styles.darkText]}>History</Text>
            </TouchableOpacity>
          </View>
        </View>
      </GestureHandlerRootView>
    </ScrollView>
  )
}

// Modify the Settings function to navigate to the SettingsScreens component
function Settings() {
  const navigation = useNavigation()
  const { isDarkmode, toggleTheme } = useTheme()
  const [notificationsOn, setNotificationOn] = useState(false)
  const { signOut } = useAuth()

  const toggleNotifications = () => {
    setNotificationOn(!notificationsOn)
  }

  const handlesignOut = async () => {
    try {
      if (signOut) {
        await signOut()
      }
      navigation.replace("Login")
    } catch (error) {
      console.error("Error signing out: ", error)
    }
  }

  const handleAppearance = () => {
    toggleTheme()
  }

  const navigateToAdvancedSettings = () => {
    navigation.navigate("SettingsScreens")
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
        />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Notification</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}
        onPress={handleAppearance}
      >
        <Ionicons name={isDarkmode ? "sunny" : "moon"} size={24} color={isDarkmode ? "white" : "black"} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Appearance</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="chatbubble-ellipses-outline" size={24} color={isDarkmode ? "white" : "black"} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Feedback</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="alarm-outline" size={24} color={isDarkmode ? "white" : "black"} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Reminder</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="lock-closed-outline" size={24} color={isDarkmode ? "white" : "black"} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Privacy & Security</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="wallet-outline" size={24} color={isDarkmode ? "white" : "black"} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>My Subscription</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}>
        <Ionicons name="help-circle-outline" size={24} color={isDarkmode ? "white" : "black"} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Help & Support</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}
        onPress={navigateToAdvancedSettings}
      >
        <Ionicons name="cog-outline" size={24} color={isDarkmode ? "white" : "black"} />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>System Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.settingsOptions, isDarkmode && styles.darkSettingsOptions]}
        onPress={handlesignOut}
      >
        <Ionicons name="log-out-outline" size={24} color="#E63946" />
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  )
}

export default function OwnerProfile() {
  const navigation = useNavigation()
  const colorScheme = useColorScheme()
  const isDarkmode = colorScheme === "dark"
  const [colorSchemeState, setColorSchemeState] = useState(Appearance.getColorScheme())
  const { currentUser } = useAuth()
  const { isDarkmode: contextDarkMode } = useTheme()

  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    if (!currentUser) return

    const database = getDatabase()
    const notificationsRef = ref(database, `notifications/${currentUser.uid}`)

    const unsubscribe = onValue(notificationsRef, (snapshot) => {
      if (snapshot.exists()) {
        const notificationsData = snapshot.val()
        const notificationsList = Object.keys(notificationsData).map((key) => ({
          id: key,
          ...notificationsData[key],
        }))

        // Filter for unread notifications
        const unreadNotifications = notificationsList.filter((notification) => !notification.read)
        setNotifications(unreadNotifications)
      } else {
        setNotifications([])
      }
    })

    return () => unsubscribe()
  }, [currentUser])

  useEffect(() => {
    if (!currentUser) {
      navigation.replace("Login")
    }
  }, [currentUser, navigation])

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
        tabBarBadge: route.name === "Home" && notifications.length > 0 ? notifications.length : null,
        tabBarBadgeStyle: {
          backgroundColor: "#1E90FF",
        },

        tabBarActiveTintColor: contextDarkMode ? "#EC9706" : "purple",
        tabBarInactiveTintColor: contextDarkMode ? "lightgrey" : "grey",
        tabBarStyle: {
          backgroundColor: contextDarkMode ? "#1E1E1E" : "#fff",
          height: 60,
          paddingBottom: 5,
        },

        headerStyle: {
          backgroundColor: contextDarkMode ? "#121212" : "white",
        },
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
          color: contextDarkMode ? "white" : "black",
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

  cardText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#444",
    textAlign: "center",
  },

  // booking section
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

  bookingCardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  bookingInfo: {
    flex: 1,
  },

  darkBookingCard: {
    backgroundColor: "#B86E00",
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

  bookingStatus: {
    fontSize: 14,
    marginTop: 5,
  },

  statusText: {
    fontWeight: "bold",
  },

  approvedStatus: {
    color: "#4CAF50",
  },

  pendingStatus: {
    color: "#FFA500",
  },

  declinedStatus: {
    color: "#F44336",
  },

  deleteBookingButton: {
    padding: 8,
  },

  scrollContainer: {
    flex: 2,
  },

  // searchbar styling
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
    padding: 1,
    borderRadius: 10,
    margin: -5,
    borderWidth: 1,
    borderColor: "gray",
  },

  darkSearchBarContainer: {
    backgroundColor: "#333",
    borderColor: "#555",
  },

  searchIcons: {
    marginRight: 10,
    color: "gray",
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
  darkSearchCard: {
    backgroundColor: "#333",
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

  // Setting page style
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
  darkSettingsOptions: {
    backgroundColor: "#333",
  },
  optionText: {
    fontSize: 16,
    marginLeft: 15,
    color: "#333",
  },
  signOutText: {
    backgroundColor: "rgba(164, 162, 158, 0.4)",
  },

  //darkmode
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

  // css styling for user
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
  darkUserOptions: {
    backgroundColor: "#333",
  },
  section: {
    width: "100%",
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#444",
    marginBottom: 10,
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

  symbolOptions: {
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

  // message style
  messageContainer: {
    flex: 1,
    backgroundColor: "white",
  },

  searchBarContainers: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e9ecef",
    padding: 5,
    borderRadius: 10,
    margin: 10,
  },

  searchIcon: {
    marginRight: 10,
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
  darkMessageItem: {
    backgroundColor: "#333",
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
  darkMessageText: {
    color: "#aaa",
  },

  time: {
    fontStyle: "italic",
  },

  // New styles for pet management
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#64748B",
  },
  noPetsContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  noPetsText: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 20,
  },
  viewPetProfile: {
    // Added this style for pet item touchable
  },
  
  // New styles for messaging
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 8,
  },
  darkSubtext: {
    color: "#aaa",
  },
  findUsersButton: {
    backgroundColor: "#1E90FF",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 20,
  },
  findUsersButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  unreadBadge: {
    backgroundColor: "#FF3B30",
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 5,
  },
  unreadBadgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
});