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
import { useState } from "react"
import { useNavigation } from "@react-navigation/native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { Ionicons } from "@expo/vector-icons"
import { GestureHandlerRootView,Switch, TextInput } from "react-native-gesture-handler"
import { useTheme } from "./ThemeContent"
import { Appearance } from "react-native" // Import Appearance
import { useAuth } from "./AuthContext"
import { useEffect } from "react"

const Tab = createBottomTabNavigator()

function HomeScreen() {
  const { isDarkmode, toggleTheme } = useTheme()
  const navigation = useNavigation()

  return (
    <ScrollView style={[styles.scrollContainer, isDarkmode && styles.darkmodeContainer]}>
      {/* pet section */}
      <View style={[styles.container, isDarkmode && styles.darkmodeContainer]}>
        <View style={styles.cardContainer}>
          <Text style={[styles.petzoneText, isDarkmode && styles.darkText]}>My Pets</Text>

          {/* Pet Card */}
          <View style={styles.images}>
            <View style={styles.petRow}>
              <TouchableOpacity onPress={() => navigation.navigate('PetDetails', {petName: 'Simba', petImage: require('../assets/image/cute_dog.png')})} 
                style = {styles.viewPetProfile}>
                <View style={styles.petItem}>
                    <Image style = {styles.cardsImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardText}> Simba</Text>
                </View>
                </TouchableOpacity>

              <TouchableOpacity onPress={() => navigation.navigate('PetDetails', {petName: 'Marco', petImage: require('../assets/image/cute_dog.png')})} 
                style = {styles.viewPetProfile}>
                <View style={styles.petItem}>
                    <Image style = {styles.cardsImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardText}> Marco</Text>
                </View>
                </TouchableOpacity>
            </View>

                <View style={styles.petRow}>
                <TouchableOpacity onPress={() => navigation.navigate('PetDetails', {petName: 'Bolt', petImage: require('../assets/image/cute_dog.png')})} 
                style = {styles.viewPetProfile}>
                <View style={styles.petItem}>
                    <Image style = {styles.cardsImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardText}> Bolt</Text>
                </View>
                </TouchableOpacity>
    
                <TouchableOpacity onPress={() => navigation.navigate('AddPet', {petName: 'Marco', petImage: require('../assets/image/cute_dog.png')})} 
                style = {styles.viewPetProfile}>
                <View style={styles.petItem}>
                    <Image style = {styles.cardsImage}
                    source = {require('../assets/image/plus-sign-vector-icon-removebg-preview.png')}/>
                    <Text style = {styles.cardText}> Add more</Text>
                </View>
                </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.bookingContainer}>
          <Text style={styles.mybookingText}>My Bookings</Text>

          <View style={styles.bookingCard}>
            <Text style={styles.bookingDate}>Date </Text>
            <Text style={styles.bookingDetail}>Simba: Time </Text>
          </View>

          <View style={styles.bookingCard}>
            <Text style={styles.bookingDate}>Date </Text>
            <Text style={styles.bookingDetail}>Marco: Time </Text>
          </View>

          <View style={styles.bookingCard}>
            <Text style={styles.bookingDate}>Date </Text>
            <Text style={styles.bookingDetail}>Marco: Time </Text>
          </View>

          <View style={styles.bookingCard}>
            <Text style={styles.bookingDate}>Date </Text>
            <Text style={styles.bookingDetail}>Bolt: Time </Text>
          </View>

          <TouchableOpacity onPress= {() => navigation.navigate('BookingScreen')}>
          <View style={styles.bookingCard}>
            <Text style={styles.bookingDate}>Add Bookings </Text>
          </View>
          </TouchableOpacity>


        </View>
        <View></View>
      </View>
    </ScrollView>
  )
}

// function for the search
function Search() {
  const [searchText, setSearchText] = useState("")
  const navigation = useNavigation()
  const { isDarkmode, toggleTheme } = useTheme()
  // const filteredItems = items.filter(item => item.ti)

  return (
    <GestureHandlerRootView>
      <View style={[styles.Search_container, isDarkmode && styles.darkmodeContainer]}>
        <View style={styles.searchBarContainer}>
          <Ionicons name="search" size={20} color="gray" style={styles.searchIcon} />
          <TextInput
            style={styles.searchBar}
            placeholder="Search for pets, minders....."
            value={searchText}
            onChangeText={(texts) => setSearchText([texts, isDarkmode && styles.darkText])}
          ></TextInput>
        </View>

        <View style={styles.browseContainer}>
          <Text style={styles.browseText}>Browse</Text>
          <TouchableOpacity style={styles.arrowContainer}>
            <View style={styles.f_arrow}>
              <Ionicons name="chevron-forward" size={18} color="black" />
            </View>
          </TouchableOpacity>
        </View>

        {/* search cards*/}
        <ScrollView contentContainerStyle={styles.cardsContainer}>
          <TouchableOpacity style={styles.searchCard} onPress={() => navigation.navigate("AvailableMinders")}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Available Minders</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchCard}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Message</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchCard}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Vet Check</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchCard}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchCard}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Share Details</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchCard}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchCard}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchCard}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchCard}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Review</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchCard}>
            <Image style={styles.cardImage} source={require("../assets/image/cute_dog.png")} />
            <Text style={styles.cardTitle}> Review</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <View></View>

      {/* display the text */}
      {/* <Text style = {styles.searchtabText}>{searchText}</Text> */}
    </GestureHandlerRootView>
  )
}

// section for messageChats
function Message() {
  // const [messages, setMessages] = useState([""])
  // const [inputText, setInputTect] = useState("");
  // const [recipient, setRecipient,] = useState([]);
  // const [modalVisible, setModalVisible] = useState(false)
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState("");

  const messageData = [
    {
      id: "1",
      name: "Nissa",
      message: "Hey! How are you?",
      time: "1:20PM",
      avatar: require ("../assets/image/dog.jpg"),
    },

    {
      id: "2",
      name: "Laptop",
      message: "Hey! Can i cancel my the Appointment",
      time: "2:30PM",
      avatar: require ("../assets/image/minder.png"),
    },

    {
      id: "3",
      name: "Lina",
      message: "Hey! Are you still coming to pick up the Dog",
      time: "12:00PM",
      avatar: require ("../assets/image/images.jpeg"),
    },
    {
      id: "4",
      name: "Ellen",
      message: "Hey! Thank you",
      time: "11:00AM",
      avatar: require ("../assets/image/cute_dog.png"),
    },
  ]



  //filter the message based on the text
  const filteredMessage = messageData.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase()) ||
    item.name.toLowerCase().includes(searchText.toLowerCase()) );

  const renderMessageItem = ({item}) => (
  <TouchableOpacity style={styles.messageItem} onPress={() => navigation.navigate("Chat", {name: item.name, avatar: item.avatar})}>

<Image source={item.avatar} style = {styles.avatar} />
<View style={styles.messageContent}>
  <Text style={styles.name}>{item.name}</Text>
  <Text style={styles.message}>{item.message}</Text>
</View>
  <Text style={styles.time}>{item.time}</Text>
  </TouchableOpacity>
  );

  return (
    <View style={styles.messageContainer}>
      {/* search bar */}

      <View style={styles.searchBarContainers}>
        <Ionicons name="search" size={20} color="gray" style= {styles.searchIcons}/>
        <TextInput style={styles.searchBar} placeholder="Search message..." value = {searchText} onChangeText={(texts) => setSearchText(texts)}/>
      </View>

      {/* Message List */}

      <FlatList data = {filteredMessage} keyExtractor={(item) => item.id}
      renderItem={renderMessageItem} contentContainerStyle={styles.messageList}
      showsVerticalScrollIndicator = {false} />
    </View>
  );
};

function User({}) {
  // const {firstName, lastName, phoneNumber, address} = route.params || {};
  const navigation = useNavigation()
  const { isDarkmode, toggleTheme } = useTheme()
  const [modalVisible, setModalVisible] = useState(false);
  const [IsLiveGPSOn, setIsLiveGPSOn] = useState(false);
  const toggleSwitch = () => setIsLiveGPSOn(previousState => !previousState);
  const [selectedCurrency, setSelectedCurrency] = useState({
    symbol: "💲",
    name: "Currency",
  })
  const currencies = [
    { symbol: "￡", name: "GPB" },
    { symbol: "💲", name: "USD" },
    { symbol: "¥", name: "JPY" },
    { symbol: "$", name: "AUD" },
    { symbol: "$", name: "CAD" },
  ]

  const handleSelectedCurrency = (currency) => {
    setSelectedCurrency(currency)
    setModalVisible(false)
  }

  return (
    <ScrollView contentContainerStyle = {styles.cardsContainer}>
    <GestureHandlerRootView>
    <View style={[styles.userContainer, isDarkmode && styles.darkmodeContainer]}>
      {/* add a profile image */}
      <Image source={require("../assets/image/cute_cartoon.jpg")} style={styles.profileImage} />

      {/* display the updated fields */}
      {/* <Text style = {[styles.usernameContainer, isDarkmode && styles.darkText]}>
            {firstName ? `${firstName} ${lastName}` : 'No name provided'}
            </Text> */}

      {/* add a username and bio */}
      {/* <Text style = {[styles.username, isDarkmode && styles.darkText]}>Cat Mom</Text>
                <Text style = {[styles.bio, isDarkmode && styles.darkText]}>I am a dog and a cat Mom 🐕🐈</Text> */}

      <TouchableOpacity onPress={() => navigation.push("EditProfile")} style={styles.editbutton}>
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Booking Preferences</Text>
        <TouchableOpacity style={styles.userOptions}>
          <Ionicons name="wallet-outline" size={24} color={isDarkmode}></Ionicons>
          <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Payment Methods</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.userOptions} onPress={() => setModalVisible(true)}>
          <Ionicons name="cash-outline" size={24} color={isDarkmode}></Ionicons>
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
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}> Select Currency</Text>

              <FlatList
                data={currencies}
                keyExtractor={(item) => item.name}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.currencyItem} onPress={() => handleSelectedCurrency(item)}>
                    <Text style={styles.currencyText}>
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
        <Text style={styles.sectionTitle}>Contact Preferences</Text>
        <TouchableOpacity style={styles.userOptions}>
          <Ionicons name="mail-outline" size={24} color={isDarkmode}></Ionicons>
          <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Marketing Preferences</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <TouchableOpacity style={styles.userOptions}>
          <Ionicons name="alarm-outline" size={24} color={isDarkmode}></Ionicons>
          <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Reminder</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style = {styles.userOptions}>
            <Ionicons name = "location-outline" size= {24} color = {isDarkmode}></Ionicons>
              <Text style = {[styles.optionText,isDarkmode && styles.darkText]}>Live GPS</Text>
                <View style = {styles.toggleOption}><Switch value = {IsLiveGPSOn} onValueChange={toggleSwitch} trackColor={{false: "#ccc", true: "#A855F7"}} thumbColor={IsLiveGPSOn ? "#fff" : "#666"}/></View>
            </TouchableOpacity>
            </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>More</Text>
        <TouchableOpacity style={styles.userOptions}>
          <Ionicons name="help-circle-outline" size={24} color={isDarkmode}></Ionicons>
          <Text style={[styles.optionText, isDarkmode && styles.darkText]}>FAQ</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.userOptions}>
          <Ionicons name="book-outline" size={24} color={isDarkmode}></Ionicons>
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

  // const handlesignOut = () => {
  //   // Sign out the user from Firebase Auth
  //   if (signOut) {
  //     signOut()
  //   }
  //   // Navigate to the Login screen and reset navigation stack
  //   navigation.replace("Login")
  // }

  const handlesignOut =  async () => {
    try {
    // Sign out the user from Firebase Auth
    if (signOut) {
      await signOut()
    }
    // Navigate to the Login screen and reset navigation stack
    navigation.replace("Login")
  }
  catch(error){
    console.error("Error signing out: ", error)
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
        ></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Notification</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions} onPress={handleAppearance}>
        <Ionicons name={isDarkmode ? "sunny" : "moon"} size={24}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Appearance</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="chatbubble-ellipses-outline" size={24} color={isDarkmode}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Feedback</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="alarm-outline" size={24} color={isDarkmode}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Reminder</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="lock-closed-outline" size={24} color={isDarkmode}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Privacy & Security</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="wallet-outline" size={24} color={isDarkmode ? "white" : "black"}>
          {" "}
        </Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>My Subscription</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="help-circle-outline" size={24} color={isDarkmode}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Help & Support</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.settingsOptions}>
        <Ionicons name="cog-outline" size={24} color={isDarkmode}></Ionicons>
        <Text style={[styles.optionText, isDarkmode && styles.darkText]}>System Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.settingsOptions, isDarkmode && styles.signOutText]} onPress={handlesignOut}>
        <Ionicons name="log-out-outline" size={24} color="#E63946"></Ionicons>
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

        // style for the buttom tab
        tabBarActiveTintColor: isDarkmode ? "#EC9706" : "purple",
        tabBarInactiveTintColor: isDarkmode ? "lightgrey" : "grey",
        tabBarStyle: {
          backgroundColour: isDarkmode ? "#1E1E1E" : "#EC9706",
          height: 60,
          paddingBottom: 5,
        },

        // style for  the header
        headerStyle: {
          backgroundColor: isDarkmode ? "#121212" : "white",
        },
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
          color: isDarkmode ? "white" : "black",
        },

        // header
        // headerLeft: () => (
        //    <TouchableOpacity onPress={() => navigation.navigate("MinderProfile")}>
        //     <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"} />
        //   </TouchableOpacity>
        // ),
        
        headerRight: () => (
          // <TouchableOpacity onPress={() => navigation.goBack()}>
          // <TouchableOpacity onPress={() => navigation.navigate("MinderProfile")} >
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
    // paddingHorizontal: 40,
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

  bookingDate: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#444",
  },

  bookingDetail: {
    fontSize: 16,
    color: "#666",
  },
  //scroller container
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
    alignItems:'center',
    backgroundColor: "#F8F5F2",
    padding: 1,
    borderRadius: 10,
    margin: -5,
    borderWidth: 1,
    borderColor: 'gray'
  },

  searchIcons: {
    marginRight: 10,
    color: 'gray'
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
    marginTop: 20,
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
  optionText: {
    fontSize: 16,
    marginLeft: 15,
    color: "#333",
  },
  signOutText: {
    // backgroundColor: '#rgba(35, 33, 33, 0.4)'
    backgroundColor: "#rgba(164, 162, 158, 0.4)",
  },

  //darkmode
  darkmodeContainer: {
    backgroundColor: "#121212",
  },
  darkText: {
    color: "black",
  },
  darkTextHeader: {
    color: "white",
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
  },
  symbolOption: {
    flexDirection: "row",
    left: 240,
  },
  editText: {
    color: "white",
    fontWeight: "bold",
  },

  toggleOption:{
    left: 200
  },

  // message style
  messageContainer: {
    flex: 1,
    backgroundColor: 'white',
  },

  searchBarContainers: {
    flexDirection: "row",
    alignItems:'center',
    backgroundColor: "#e9ecef",
    padding: 5,
    borderRadius: 10,
    margin: 10,
  },

  searchIcon: {
    marginRight: 10
  },

  searchBar: {
    flex:1,
    height: 40,
    fontSize: 16,
  },

  messageList:{
    paddingHorizontal: 10
  },

  messageItem: {
    flexDirection: "row",
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius:10,
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity:0.1,
    shadowRadius: 5,
    elevation: 3
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10
  },

  messageContent: {
    flexGrow: 1,
    flexShrink: 1
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: '#333'
  },
  message: {
    color: 'gray'
  },

  time: {
    fontStyle: 'italic'
  }
})


