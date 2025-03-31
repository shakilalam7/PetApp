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
import { Menu, Button, Divider, Provider } from 'react-native-paper';


export default function SignUpScreen() {
  const navigation = useNavigation()
  const { currentUser, userData } = useAuth()
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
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

  const handleSignUp = async () => {
    // Basic validation
    if (!username || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields")
      return
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match")
      return
    }

    setLoading(true)
    try {
      console.log(`Attempting to register user: ${email}`)
      // Register user as an Owner by default
      const result = await registerUser(email, password, username, "Owner")

      if (result.success) {
        console.log("Registration successful")

        // Navigate directly to OwnerProfile
        navigation.reset({
          index: 0,
          routes: [{ name: "OwnerProfile" }],
        })
      } else {
        console.log("Registration failed:", result.error)
        Alert.alert("Error", result.error)
      }
    } catch (error) {
      console.error("Registration error:", error)
      Alert.alert("Error", error.message)
    } finally {
      setLoading(false)
    }
  }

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










