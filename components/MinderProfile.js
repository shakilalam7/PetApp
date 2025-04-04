"use client"

import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, useColorScheme, Modal,FlatList,S } from "react-native"
import { useState, useEffect } from "react"
import { useNavigation } from "@react-navigation/native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { Ionicons } from "@expo/vector-icons"
import { GestureHandlerRootView,Switch, TextInput } from "react-native-gesture-handler"
import { useTheme } from "./ThemeContent"
import { useAuth } from "./AuthContext"
import { Calendar } from "react-native-calendars"



const Tab = createBottomTabNavigator()

function HomeScreen() {
  const { isDarkmode} = useTheme()
  const navigation = useNavigation()
  const [selectedDate, setSelectedDate] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedActivity,setSelectedActivity] = useState('');
  const [availableDates, setAvailableDates] = useState({});
  const [markedDates, setMarkedDates] = useState({});

  const activities = {
    '2025-04-15': 'PetWalk with John',
    '2025-04-10': 'Pet grooming appointment',
    '2025-04-16': 'Pet sitting session',
  };

  useEffect(() => {
    const initialMarkedDates = Object.keys(activities).reduce((acc, date) => {
      acc[date] = {
        marked: true,
        dotColor: 'red',
        activeOpacity:0,
      };
      return acc;
    }, {});
    setMarkedDates(initialMarkedDates); 
  }, []);

  const onDayPress = (day) => {
    setSelectedDate(day.dateString);
    if(activities[day.dateString]){
      setSelectedActivity(activities[day.dateString]);
      // setModalVisible(true);
    }
    else {
      setSelectedActivity('No activity scheduled');
    }
      setModalVisible(true);
    };


    const handleAddAvailability = () => {
      if(selectedDate && !activities[selectedDate]){

        const newAvailableDates = {
          ...availableDates, 
          [selectedDate]:
          {
            marked: true,
            dotColor: 'green',
          }
        }

        const newMarkedDates = {
          ...markedDates, 
          [selectedDate]: {
              marked: true,
              dotColor: 'green',
              activeOpacity: 0
          }
        }

        setAvailableDates(newAvailableDates);
        setMarkedDates(newMarkedDates);

      }
      setModalVisible(false);

  };

  const combineMarkeddates = {
      ...markedDates,
      ...availableDates,
      ...(selectedDate && {
      [selectedDate]: {
        ...(markedDates[selectedDate || availableDates[selectedDate] || {}]),
        selected: true,
        dotColor: 'green',
  }
  })
};


  const navigatetoViewPayment = () => {
    navigation.navigate('ViewPayment', {
      hourlyRate : 24
    });
  };

  const navigateToApprovalScreen = () => {
    navigation.navigate('BookingApprovalScreen', {
      selectedDate, selectedActivity
    });
  };

  const navigatetoReadReviews = () => {
    navigation.navigate('ReadReviews', {
      hourlyRate : 24
    });
  };

  return (
    <ScrollView style={[styles.scrollContainer, isDarkmode && styles.darkmodeContainer]}>
      
      {/* calender section */}
      <View style={styles.section}>
        <Text style = {styles.headings}>Availability Calendar</Text>
        <View style={styles.card}>

          <Calendar 
          onDayPress={onDayPress} 
          markedDates={combineMarkeddates}
        //   markedDates={{
        //   ...markedDates,
        //   ...availableDates,
        //   ...(selectedDate && {
        //   [selectedDate]: {
        //     ...(markedDates[selectedDate || availableDates[selectedDate] || {}]),
        //     selected: true,
        //     dotColor: 'green',
        //     selectedTextColor: '#fff',
        //   },
        // })
        // }}
        style={styles.calender} 
       />

        <Text style={styles.selectedDateText}>
          {selectedDate ? `Selected Date: ${selectedDate}`: 'Select a date'}</Text>

          {/* section for bookings history */}
        <View style={styles.section}>
          <Text style = {styles.heading}>Manage a Booking</Text>
          <View style={styles.card}>
          <Text style = {styles.cardText}>View booking details here</Text>
          <TouchableOpacity style={styles.button} onPress={navigateToApprovalScreen}>
            <Text style={styles.buttonText}>View Bookings</Text>
          </TouchableOpacity>
          </View>
        </View>

          {/* section for payment history */}
          <View style={styles.section}>
            <Text style = {styles.heading}>Payment History</Text>
            <View style={styles.card}>
            <Text style = {styles.cardText}>View payment history here</Text>
            <TouchableOpacity style={styles.button} onPress={navigatetoViewPayment}>
              <Text style={styles.buttonText}>View Payments</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
            <Text style = {styles.heading}>Reviews</Text>
            <View style={styles.card}>
            <Text style = {styles.cardText}>Read Your Reviews by Owners</Text>
            <TouchableOpacity style={styles.button} onPress={navigatetoReadReviews}>
              <Text style={styles.buttonText}>Read Reviews</Text>
            </TouchableOpacity>
          </View>
        </View>

          {/* modal for activity details*/}
        <Modal visible = {modalVisible} animationType="slide" transparent={true} 
          onRequestClose={() => setModalVisible(false)}>

           <View style={styles.modalOver}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}> Activity for {selectedDate}</Text>
              <Text style={styles.modalText}>{selectedActivity}</Text>

              {/* {selectedActivity !== 'No activity scheduled' &&(
              <Image source={require('../assets/image/dog.jpg')} style={styles.avatar}/>
            )} */}


          {selectedActivity === "No activity scheduled" && (
              <TouchableOpacity style={[styles.closeButton, styles.addButton]} 
              onPress={() => {handleAddAvailability();
              setModalVisible(false);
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
          <TouchableOpacity onPress={() => navigation.navigate("MinderProfile")} style={styles.arrowContainer}>
            <View style={styles.f_arrow}>
              <Ionicons name="chevron-forward" size={18} color="black" />
            </View>
          </TouchableOpacity>
        </View>

        {/* search cards*/}
        <ScrollView contentContainerStyle={styles.cardsContainer}>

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
            <TextInput style={styles.searchBar} placeholder="Search message..."
            value = {searchText} onChangeText={(texts) => setSearchText(texts)}/>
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
      <TouchableOpacity onPress={() => navigation.push("MindersEditPage")} style={styles.editbutton}>
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>

      <View style={styles.sections}>
        <Text style={styles.sectionTitle}>Booking Preferences</Text>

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

      <View style={styles.sections}>
        <Text style={styles.sectionTitle}>Contact Preferences</Text>
        <TouchableOpacity style={styles.userOptions}>
          <Ionicons name="mail-outline" size={24} color={isDarkmode}></Ionicons>
          <Text style={[styles.optionText, isDarkmode && styles.darkText]}>Marketing Preferences</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sections}>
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

      <View style={styles.sections}>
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

  const handlesignOut = () => {
    // Sign out the user from Firebase Auth
    if (signOut) {
      signOut()
    }
    // Navigate to the Login screen and reset navigation stack
    navigation.replace("Login")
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


export default function MinderProfile() {
  const navigation = useNavigation()
  const colorScheme = useColorScheme()
  const isDarkmode = colorScheme === "dark"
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
          // backgroundColor: isDarkmode ? "#1E1E1E" : "#EC9706",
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
        //   <TouchableOpacity onPress={() => navigation.goBack()}>
        //     <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"} />
        //   </TouchableOpacity>
        // ),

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
    paddingHorizontal:10
  },

  section:{
    marginBottom: 20
  },
  heading: {
    fontSize:22,
    fontWeight:'600',
    color: '#333',
    marginBottom:25,
    textAlign:'center'
  },

  headings:{
    fontSize:22,
    fontWeight:'600',
    color: '#333',
    marginBottom:20,
    textAlign:'center',
    top: 12

  },

  card:{
    backgroundColor:'#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width:0, height:2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    padding:20,
  },
  
  calender:{
    marginTop: 10,
    borderRadius:10,
    overflow: 'hidden',
    // backgroundColor:'#FAF3E0',
    // padding:10,
    // shadowColor: '#aaa',
    // shadowOffset: {width:0, height:2},
    // shadowOpacity: 0.3,
    // shadowRadius: 4,
    // elevation: 6,
    // borderWidth: 1,
    // borderColor:"#E5D5C3",
    // position: 'relative'
  },

  selectedDateText:{
    marginTop: 15,
    fontSize:16,
    color: '#333',
    textAlign:'center',
    marginBottom: 20
  },

  cardText: {
    fontSize:16,
    color:'#555',
    marginBottom: 10,
    paddingBottom: 15,
    fontWeight: "bold",
    textAlign: 'center'
  },
  
  button:{
    backgroundColor: '#1E90FF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight:'500'
  },

  modalOver: {
    flex:1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalContainer:{
    backgroundColor: '#fff',
    borderRadius:10,
    padding:20,
    width:'80%',
    alignItems: 'center'
  },
  modalTitle:{
    fontSize: 20,
    fontWeight:'600',
    color: '#333',
    marginBottom:15,
    marginLeft:50,
    top: 5
  },
  modalText:{
    fontSize:16,
    color:'#555',
    marginLeft:1,
    marginBottom:16,
    textAlign:'center',
    top: 3,
  },

  // avatar:{
  //   width:50, #EC9706
  //   height:50,
  //   borderRadius:25,
  //   marginRight: 260,
  //   bottom: 30
  // },

  closeButton:{
    backgroundColor: '#1E90FF',
    paddingVertical: 12,
    paddingHorizontal:24,
    borderRadius: 16,
    marginTop: 12,
    shadowOffset: {width:0, height:2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
     width: '90%',
    alignItems: 'center'
  },

  // addButton:{
  //   backgroundColor:'#16A34A'
  // },
  closeButtonText:{
    color: 'white',
    fontSize: 15,
    fontWeight: 600
  },

  // message style
  messageContainer: {
    flex: 1,
    backgroundColor: 'white',
  },

  searchBarContainers: {
    flexDirection: "row",
    alignItems:'center',
    backgroundColor: "#F8F5F2",
    padding: 10,
    borderRadius: 10,
    margin: 10,
    borderWidth: 1,
    borderColor: 'gray'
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
  editText:{
    color: 'white',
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
  toggleOption:{
    left: 200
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

  // cardText: {
  //   fontSize: 16,
  //   fontWeight: "bold",
  //   color: "#444",
  //   textAlign: "center",
  //   paddingBottom: 15
  // },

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

  // searchBarContainer: {
  //   height: 40,
  //   backgroundColor: "#F8F5F2",
  //   borderRadius: 12,
  //   paddingHorizontal: 12,
  //   flexDirection: "row",
  //   alignItems: "center",
  //   position: "relative",
  //   shadowColor: "#000",
  //   shadowOpacity: 0.1,
  //   shadowRadius: 5,
  //   elevation: 3,
  // },

  searchBarContainer:{
    flexDirection: "row",
    alignItems:'center',
    backgroundColor: "#F8F5F2",
    padding: 10,
    borderRadius: 10,
    margin: -5,
    borderWidth: 1,
    borderColor: 'gray'
  },

  searchIcon: {
    marginRight: 10,
    // color: 'white'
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
})


