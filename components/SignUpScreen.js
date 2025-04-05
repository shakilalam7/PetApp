"use client"

import { useState, useEffect } from "react"
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native"
import { StatusBar } from "expo-status-bar"
import Animated, { FadeInUp } from "react-native-reanimated"
import { useNavigation } from "@react-navigation/native"
import { registerUser } from "../firebase/auth"
import { useAuth } from "./AuthContext"
import * as Location from 'expo-location'
import { Menu, Button, Divider, Provider } from 'react-native-paper';


export default function SignUpScreen() {
  const navigation = useNavigation()
  const { currentUser, userData } = useAuth()
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [locationPermissionGranted, setLocationPermissionGranted] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const [visible, setVisible] = useState(false);
  const [role, setRole] = useState('Register as');
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  // Check if user is already logged in
  useEffect(() => {
    if (currentUser && userData) {
      console.log("User already logged in, redirecting to profile")
      if (userData.userType === "Owner") {
        navigation.replace("OwnerProfile")
      } else if (userData.userType === "Minder") {
        navigation.replace("MinderProfile")
      } else {
        navigation.replace("ChooseAccount")
      }
    }
  }, [currentUser, userData, navigation])

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        setLocationPermissionGranted(true);
        console.log("Location permission granted");
      } else {
        console.log("Location permission denied");
        // You might want to alert the user that location is needed for minders
      }
    })();
  }, []);

  const handleSignUp = async () => {
    // Basic validation
    if (!username || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
  
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
  
    // Determine user type based on the dropdown selection
    const userType = role.includes("Minder") ? "Minder" : "Owner";
    
    setLoading(true);
    try {
      console.log(`Attempting to register user: ${email} as ${userType}`);
      
      // Get location if user is a minder and permission is granted
      let locationData = null;
      if (userType === "Minder" && locationPermissionGranted) {
        try {
          const location = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });
          
          locationData = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          };
          console.log("Got location:", locationData);
        } catch (locationError) {
          console.log("Error getting location:", locationError);
          // Continue registration even if location fails
        }
      }
      
      // Register user with the appropriate type
      const result = await registerUser(email, password, username, userType);
  
      if (result.success) {
        console.log("Registration successful");
        
        // If this is a minder and we have location data, update their profile
        if (userType === "Minder" && locationData && result.user) {
          try {
            const database = getDatabase();
            const userRef = ref(database, `users/${result.user.uid}`);
            
            // Add minder-specific fields
            await update(userRef, {
              location: locationData,
              hourlyRate: 25, // Default hourly rate
              rating: 4.5,    // Default rating
              reviewCount: 0, // Default review count
              bio: "New pet minder available for your furry friends!"
            });
            
            console.log("Updated minder profile with location");
          } catch (updateError) {
            console.log("Error updating minder profile:", updateError);
            // Continue even if update fails
          }
        }
  
        // Navigate to the appropriate profile
        if (userType === "Owner") {
          navigation.reset({
            index: 0,
            routes: [{ name: "OwnerProfile" }],
          });
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: "MinderProfile" }],
          });
        }
      } else {
        console.log("Registration failed:", result.error);
        Alert.alert("Error", result.error);
      }
    } catch (error) {
      console.error("Registration error:", error);
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (

    <Provider>
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps = 'handled'>
          <StatusBar style="light" />

          {/* Images at the top */}
          <View style={styles.imageContainer}>
            <Animated.Image
              entering={FadeInUp.delay(200).duration(1000).springify()}
              style={styles.image1}
              source={require("../assets/image/pexels-weekendplayer-132340-removebg-preview.png")}
            />
            <Animated.Image
              entering={FadeInUp.delay(300).duration(1000).springify()}
              style={styles.image2}
              source={require("../assets/image/pexels-weekendplayer-132340-removebg-preview.png")}
            />
          </View>

          {/* Title */}
          <Text style={styles.title}>SignUp</Text>

          {/* Form */}
          <View style={styles.formContainer}>

             <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor="white"
              value={username}
              onChangeText={setUsername}
            />

            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="white"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />


            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="white"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TextInput
              style={styles.input}
              placeholder="Confirm password"
              placeholderTextColor="white"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

        <View style = {styles.dropdownContainer}>
                <Menu visible = {visible} onDismiss = {closeMenu}
                anchor = {
                    <Button mode='contained' onPress = {openMenu} style = {styles.dropdownButton}>
                        <Text style = {{fontWeight: 'bold', fontSize: 16}}>{role}</Text>
                    </Button>
                }>
                    <Menu.Item onPress={() => { setRole('Register as Minder'); closeMenu(); }} title = "Register as Minder" style = {styles.signupText}/>
                        <Divider/>
                        <Menu.Item onPress={() => { setRole('Register as Owner'); closeMenu(); }} title = "Register as Owner" style = {styles.signupText}/>
                        </Menu>
                    </View>

            <Text style = {styles.orText}>OR</Text>

            <View style = {styles.buttonContainer}>
            <TouchableOpacity style={styles.signupButton} onPress={handleSignUp} disabled={loading}>
              <Text style={styles.buttonText}>{loading ? "Signing Up..." : "SignUp"}</Text>
            </TouchableOpacity>
          </View>

          {/* Login link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.push("Login")} style={styles.loginButton}>
              <Text style={styles.loginButtonText}>Login Here</Text>
            </TouchableOpacity>
          </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
    </Provider>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#EC9706",
  },
  container: {
    flex:1,
    justifyContent: 'center',
    alignContent: 'center',
    backgroundColor: '#EC9706'
},
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  imageContainer: {
    flexDirection: 'row',
      justifyContent: 'space-around',
      width: '100%',
      position: 'absolute',
      top: 100,
      zIndex:1,
      elevation: 1,
  },

  image2: {
    height:100,
    width:65,
    zIndex: 20,
    elevation: 20
},

image1: {
    height: 200,
    width:90,
    zIndex: 20,
    elevation: 20
},

title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 10,
    top: 50
  },

  formContainer: {
    padding: 10,
    cursor: 'pointer',
    marginTop: 15,
  },
  input: {
    height: 50,
    width: '90%',
    borderWidth: 1,
    borderRadius: 10,
    bottom: -215,
    paddingHorizontal: 10,
    marginBottom: 15,
    left: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },

  signupButton: {
    backgroundColor: 'blue',
    fontSize:20,
    padding: 15,
    width: '31%',
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 20,
    top: 145,
    left: 140,
    },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  loginContainer: {
    flexDirection: "column",
    alignItems: "center",
    marginTop: 30,
  },

  loginText: {
    fontSize: 16,
    fontStyle:'italic',
    top: 60,
    right: 80,
    margin: 90,
    },

  loginButton: {
    color: 'blue',
    fontWeight: 'bold',
    fontSize: 17,
    bottom: -45,
    left: 90
  },

  loginButtonText: {
    color: "blue",
    textDecorationLine: 'underline',
    fontSize: 16,
    fontStyle: 'italic',
    fontWeight: 'bold',
    marginTop: -95,
    right: 25
  },

  //or Text in between the Register ans Signup text
  orText:{
    left: 190,
    top: 135,
    fontWeight: 'bold',
    fontSize: '20'
},

// dropdown styling
  dropdownContainer:{
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 110,
    top: 140,
    position: 'relative'
    },

    dropdownButton:{
      backgroundColor: 'blue',
      width: '80%',
      padding: 5,
      borderRadius: 30
    },

})










