import {View, Text, Image, StyleSheet,TextInput, TouchableOpacity} from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import Animated, {FadeIn, FadeInUp, FadeOut} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react'

export default function Recoverpassword() {
  const navigation = useNavigation(); // for navigation between pages
  const [showPasswordFields, setShowPasswordFields] = useState(false); // use to set the visibilty

  return (
  <View style = {styles.container}>
    <Text style = {styles.text}>Recover password</Text> 

      {/* form */}
  <View >
      <Text style= {styles.mailtext}>Enter your email</Text>
      <TextInput style = {styles.userinput} placeholder='email' placeholderTextColor={'#aaa'}></TextInput>
    </View>

     <View>
      <TouchableOpacity onPress={() => setShowPasswordFields (!showPasswordFields)}>
      <Image style = {styles.dog_arrow} 
          source = {require('../assets/image/dog_arrow-2559160135-removebg-preview.png')}/>
          </TouchableOpacity>
    </View>


    {showPasswordFields && (
      <>
      <View >
      <Text style= {styles.mailtext}>New Password</Text>
      <TextInput style = {styles.userinput} placeholder='password' placeholderTextColor={'#aaa'} secureTextEntry/>
    </View>

    <View >
      <Text style= {styles.passwordtext}>Re-enter New Password</Text>
      <TextInput style = {styles.userinput} placeholder='password' placeholderTextColor={'#aaa'} secureTextEntry/>
    </View>


  <View>
    <TouchableOpacity onPress={() => navigation.navigate('Login')} style = {styles.continue}>
        <Text style = {styles.buttonText}>Continue</Text>
      </TouchableOpacity>
  </View>
  </>
)}

<View style = {styles.backbuttonContainer}>
  <TouchableOpacity onPress={() => navigation.navigate('Login')} style = {styles.userback}>
        <Text style = {styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </View>

  </View>

  );
}


// style
const styles = StyleSheet.create({
  container:{
    flex: 1,
  },

  text:{
    padding: 80,
    backgroundColor: 'gray',
    fontWeight: 'bold',
    fontStyle: 'italic',
    textAlign: 'center'
},
// email/password input
  userinput: {
    borderRadius: 8,
    backgroundColor: '#C0C0C0',
    padding: 20,
    width: '70%',
    paddingHorizontal: 10,
    color: '#000000',
    marginBottom: 30,
    marginLeft: 40
},
//back button
  userback: {
      borderRadius: 5,
      backgroundColor: 'green',
      width: 90,
      fontSize:20,
      padding: 12,
      marginLeft: 50,
      alignItems: 'center'
  },

 //text of the continue button
  buttonText: {
    fontSize: 16,
    fontWeight:'bold',
  },

  //text of the mailtext
  mailtext:{
    padding: 20,
    textAlign:'center',
    marginRight: 220,
  },

  //text of the password
  passwordtext: {
    textAlign:'center',
    padding: 20,
    marginRight: 170,
  },

  //dog logo
  dog_arrow :{
    width: 100,
    height:80,
    resizeMode: 'contain',
    marginTop: -100,
    marginLeft: 300,

  },

  //continue botton
  continue: {
    borderRadius: 5,
    backgroundColor: 'purple',
    width: '50%',
    fontSize:20,
    padding: 13,
    marginTop: 20,
    margin: 150,
    alignItems: 'center',
    marginLeft: 80,
},

// backbutton
backbuttonContainer: {
  position:'absolute',
  bottom: 20,
  left: '10%',
  margin: 60,
  transform: [{translateX: -45}],
},

});