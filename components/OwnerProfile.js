
import {View, Text, Image, StyleSheet,ScrollView, TouchableOpacity, SearchBar, useColorScheme} from 'react-native'
import React, {useState} from 'react';
import { useNavigation} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {Ionicons} from '@expo/vector-icons';
import { GestureHandlerRootView, TextInput } from 'react-native-gesture-handler';
import { useTheme } from './ThemeContent';
import { colorScheme } from 'nativewind';



const Tab = createBottomTabNavigator();


function HomeScreen(){
    const {isDarkmode, toggleTheme} = useTheme();
    const navigation = useNavigation();

    return (
    <ScrollView style = {[styles.scrollContainer, isDarkmode && styles.darkmodeContainer]}>

    { /* pet section */}
    <View style = {[styles.container, isDarkmode && styles.darkmodeContainer]}>
            
        <View style = {styles.cardContainer}>
            <Text style = {[styles.petzoneText, isDarkmode && styles.darkText]}>My Pets</Text>
            
            {/* Pet Card */}
            <View style={styles.images}>
                <View style={styles.petRow}>

                <View style={styles.petItem}>
                    <Image style = {styles.cardsImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardText}> Marco</Text>
                </View>
    
                <View style={styles.petItem}>
                    <Image style = {styles.cardsImage}
                        source = {require('../assets/image/cute_dog.png')}/>
                        <Text style = {styles.cardText}> Simba</Text>
                    </View>
                </View>

                <View style={styles.petRow}>
                <View style={styles.petItem}>
                    <Image style = {styles.cardsImage}
                        source = {require('../assets/image/cute_dog.png')}/>
                        <Text style = {styles.cardText}> Bolt</Text>
                </View>
    
                <View style={styles.petItem}>
                    <Image style = {styles.addPetImage}
                        source = {require('../assets/image/plus-sign-vector-icon-removebg-preview.png')}/>
                        <Text style = {styles.cardText}> Add more</Text>
                </View>
            </View>
        </View>
        </View>
    
            <View style = {styles.bookingContainer}>
            <Text style = {styles.mybookingText}>My Bookings</Text>

            <View style= {styles.bookingCard}>
            <Text style = {styles.bookingDate}>Date </Text>
            <Text style = {styles.bookingDetail}>Simba: Time </Text></View>

            <View style= {styles.bookingCard}>
            <Text style = {styles.bookingDate}>Date </Text>
            <Text style = {styles.bookingDetail}>Marco: Time </Text></View>

            <View style= {styles.bookingCard}>
            <Text style = {styles.bookingDate}>Date </Text>
            <Text style = {styles.bookingDetail}>Marco: Time </Text></View>

            <View style= {styles.bookingCard}>
            <Text style = {styles.bookingDate}>Date </Text>
            <Text style = {styles.bookingDetail}>Bolt: Time </Text></View>

            </View>
        <View >
    </View>      
</View>
</ScrollView>

);}

// function for the search
function Search(){
    const [searchText, setSearchText] = useState('');
    const navigation = useNavigation();
    const {isDarkmode, toggleTheme} = useTheme();
    // const filteredItems = items.filter(item => item.ti)

    return (
     <GestureHandlerRootView>
        <View style = {[styles.Search_container, isDarkmode && styles.darkmodeContainer]}>
            <View style = {styles.searchBarContainer}>
        <Ionicons name = "search" size = {20} color="gray" style = {styles.searchIcon}/>
            <TextInput style= {styles.searchBar}
            placeholder='Search for pets, minders.....' value = {searchText}
            onChangeText={texts => setSearchText ([texts, isDarkmode && styles.darkText])}>
            </TextInput>
            </View>

            <View style = {styles.browseContainer}>
            <Text style = {styles.browseText}>Browse</Text>
                <TouchableOpacity onPress = {() => navigation.navigate('MinderProfile')} style={styles.arrowContainer}>
                   <View style = {styles.f_arrow}><Ionicons name = "chevron-forward" size= {18} color = "black"/></View>
                </TouchableOpacity>
            </View>

            {/* search cards*/}
            <ScrollView contentContainerStyle = {styles.cardsContainer}>
                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Available Minders</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Message</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Vet Check</Text>
                </TouchableOpacity>
    
                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Review</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Share Details</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Review</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Review</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Review</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Review</Text>
                </TouchableOpacity>

                <TouchableOpacity style = {styles.searchCard}>
                    <Image style = {styles.cardImage}
                    source = {require('../assets/image/cute_dog.png')}/>
                    <Text style = {styles.cardTitle}> Review</Text>
                </TouchableOpacity>
                </ScrollView>
                
            </View>
            
        <View >
    </View>      

            {/* display the text */}
            {/* <Text style = {styles.searchtabText}>{searchText}</Text> */}
     </GestureHandlerRootView>
        
    );
}

// section for messageChats
function Message(){

    const[messages, setMessages] = useState([''])
    return (
        <View>
            <Text>Message</Text>
        </View>
    )
}

function UserProfile(){
    return (
        <View>
            <Text>UserProfile</Text>
        </View>
    )
}

function Settings(){
    const navigation = useNavigation();
    const {isDarkmode, toggleTheme} = useTheme();
    const [notificationsOn, setNotificationOn] = useState(false);

    const toggleNotifications = () => {
        setNotificationOn(!notificationsOn)
    };

    const handlesignOut = ()=> {
        navigation.replace('Login')
    };

    const handleAppearance = () => {
        toggleTheme();
    }
    return (
        <View style = {[styles.settingsContainer, isDarkmode && styles.darkmodeContainer]}>
            <Text style = {[styles.settingsHeader, isDarkmode && styles.darkTextHeader]}>Settings</Text>

            <TouchableOpacity style = {styles.settingsOptions} onPress={toggleNotifications}>
                <Ionicons name = {notificationsOn ? 'notifications' : 'notifications-off'} size= {24} color = {notificationsOn ? 'black' : 'black'}></Ionicons>
                <Text style = {[styles.optionText, isDarkmode && styles.darkText]}>Notification</Text>
            </TouchableOpacity>

            <TouchableOpacity style = {styles.settingsOptions} onPress={handleAppearance}>
                <Ionicons name = {isDarkmode ? "sunny" : "moon"} size= {24}></Ionicons>
                <Text style = {[styles.optionText, isDarkmode && styles.darkText]}>Appearance</Text>
            </TouchableOpacity>

            <TouchableOpacity style = {styles.settingsOptions}>
                <Ionicons name = "lock-closed-outline" size= {24} color = {isDarkmode}></Ionicons>
                <Text style = {[styles.optionText, isDarkmode && styles.darkText]}>Privacy  & Security</Text>
            </TouchableOpacity>

            <TouchableOpacity style = {styles.settingsOptions}>
                <Ionicons name = "wallet-outline" size= {24} color = {isDarkmode}></Ionicons>
                <Text style = {[styles.optionText, isDarkmode && styles.darkText]}>My Subscription</Text>
            </TouchableOpacity>

            <TouchableOpacity style = {styles.settingsOptions}>
                <Ionicons name = "help-circle-outline" size= {24} color = {isDarkmode}></Ionicons>
                <Text style = {[styles.optionText, isDarkmode && styles.darkText]}>Help & Support</Text>
            </TouchableOpacity>

            <TouchableOpacity style = {[styles.settingsOptions, isDarkmode && styles.signOutText]} onPress={handlesignOut}>
                <Ionicons name = "log-out-outline" size= {24} color = "#E63946"></Ionicons>
                <Text style = {[styles.optionText, isDarkmode && styles.darkText]}>Sign Out</Text>
            </TouchableOpacity>

        </View>
    )
}

export default function OwnerProfile() {
    const navigation = useNavigation();
    const colorScheme = useColorScheme();
    const isDarkmode = colorScheme === 'dark'
  return (
   <Tab.Navigator screenOptions = {({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
            let iconName;

            if(route.name === 'Home'){
                iconName = focused ? 'home' : 'home-outline';
            // return (
            //     <Ionicons 
            //     name = {iconName}
            //     size={size}
            //     color={color}
            //     onPress={() => navigation.navigate ('Login')}/>
            // );
        }

            else if (route.name === 'Search'){
                iconName = focused ? 'search' : 'search-outline';}
            else if (route.name === 'Message'){
                iconName = focused ? 'chatbubble' : 'chatbubble-outline';}
            else if (route.name === 'UserProfile'){
                iconName = focused ? 'person' : 'person-outline';}
            else if (route.name === 'Settings'){
                iconName = focused ? 'settings' : 'settings-outline';}
            

        return <Ionicons name = {iconName} size={size} color = {color}/>
    },

    // style for the buttom tab
    tabBarActiveTintColor:isDarkmode ? '#EC9706' : 'purple',
    tabBarInactiveTintColor: isDarkmode ? 'lightgrey' : 'grey',
    tabBarStyle: {
        backgroundColour:isDarkmode ? '#1E1E1E': '#EC9706',
        height: 60,
        paddingBottom: 5,
    },

    // style for  the header 
    headerStyle: {
        backgroundColor: isDarkmode ? '#121212' : 'white',
    },
    headerTitleStyle: {
        fontWeight: 'bold',
        fontSize: 20,
        color: isDarkmode ? 'white' : 'black'
    },

    // header 
    headerLeft: () => (
        <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name = "arrow-back" size={24} color={"black"}/>
        </TouchableOpacity>
    ),

    headerRight:() => (
        <TouchableOpacity onPress={() => navigation.goBack()}>
        <Image style = {styles.userImage}
                    source = {require('../assets/image/icon.png')}/>
    </TouchableOpacity>
    )
   })}
   >
    {/* buttom tab names  */}
    <Tab.Screen name = "Home" component={HomeScreen} options = {{title: 'Welcome👋🏽'}}/>
    <Tab.Screen name = "Search" component={Search}/>
    <Tab.Screen name = "Message" component={Message}/>
    <Tab.Screen name = "UserProfile" component={UserProfile}/>
    <Tab.Screen name = "Settings" component={Settings}/>
    </Tab.Navigator>
  );
}


const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: '#F8F5F2',
        alignItems: 'center',
        paddingVertical: 20,
    },

    userImage:{
        resizeMode: 'contain',
        height: 40,
        width: 70,
        right: 10
    },

    cardContainer:{
        width: '90%',
        backgroundColor: 'rgba(182, 179, 179, 0.4)',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 4
    },

    petzoneText:{
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 20,
        top: -1,
        marginBottom: 17,
        color: 'black'
    },

    images:{
        justifyContent: 'space-between'
    },

    petRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 15
        // paddingHorizontal: 40,
    },
    petItem:{
        alignItems: 'center',
    },

     cardsImage:{
        width: 130,
        height: 120,
        borderRadius: 50,
        marginBottom:5,
        backgroundColor: '#F8F5F2',
     },

     addPetImage: {
        width: 130,
        height: 120,
        borderRadius: 50,
        marginBottom: 5,
        backgroundColor: '#F8F5F2',
        borderWidth: 2,
        borderColor: '#CCC'
     },

    cardText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#444',
        textAlign: 'center',
    },

   
    // booking section
    bookingContainer:{
        width: '90%',
        backgroundColor: 'rgba(182, 179, 179, 0.4)',
        borderRadius: 12,
        marginBottom: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 4
    },

    mybookingText:{
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 20,
        marginBottom: 10,
        color: '#333'
    },
    bookingCard: {
        backgroundColor: '#EC9706',
        borderRadius: 8,
        padding: 15,
        marginVertical: 5,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2
    },
    
    bookingDate: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#444'
    },

    bookingDetail: {
        fontSize: 16,
        color: '#666'
    },

    // mybookingInfoContainer: {
    //     backgroundColor: 'rgba(182, 179, 179, 0.4)',
    //     padding: 10,
    //     width: '90%',
    //     borderRadius: 5
        
    // },
    // mybookingInfoContainer1: {
    //     backgroundColor: 'rgba(182, 179, 179, 0.4)',
    //     top: 15,
    //     width: '90%',
    //     borderRadius: 5
    // },
    // mybookingInfoContainer2: {
    //     backgroundColor: 'rgba(182, 179, 179, 0.4)',
    //     top: 15,
    //     width: '90%',
    //     borderRadius: 5,
    //     marginTop: 10
    // },
    //scroller container
    scrollContainer:{
        flex: 2,
    },

    // searchbar styling
    Search_container: {
        flex: 1,
        backgroundColor: '#F8F5F2',
        padding: 20,
    
    },
    searchBar:{
        flex: 1,
        fontSize:16,
    },

    searchBarContainer: {
        height: 40,
        backgroundColor: '#EC9706',
        borderRadius: 12,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    
    searchIcon: {
        marginRight: 10,
        // color: 'white'
    },

    searchtabText:{
        fontSize: 18,
        color: 'blue',
        marginTop: 10
    },
    browseContainer:{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        justifyContent: 'space-between',
    },
    browseText:{
        fontWeight: 'bold',
        fontSize: 17,
        color: '#333'
    },
    arrowContainer: {
        padding:8,
        backgroundColor: '#FFD700',
        borderRadius:50,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3
    },
    cardsContainer:{
        marginTop: 20,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between'
    },
    searchCard:{
        width: '40%',
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 15,
        alignItems: 'center',
        marginBottom: 15,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3
        
    },
    cardImage:{
        width: 60,
        height: 60,
        borderRadius: 10,
        marginBottom: 10
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#444',
        textAlign: 'center'
    },

    // Setting page style
    settingsContainer: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        padding: 20
    },
    settingsHeader: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
    },

    settingsOptions: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        backgroundColor: 'white',
        paddingHorizontal: 20,
        borderRadius: 10,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3, 
    },
    optionText:{
        fontSize: 16,
        marginLeft: 15,
        color: '#333',
    }, 
    signOutText: {
        // backgroundColor: '#rgba(35, 33, 33, 0.4)'  
        backgroundColor: '#rgba(164, 162, 158, 0.4)', 
    },

    //darkmode 
    darkmodeContainer: {
        backgroundColor: '#121212',
    },
    darkText: {
        color: 'black'
    },
    darkTextHeader: {
        color: 'white'
    }




})

