import {View, Text, Image, StyleSheet,ScrollView, TouchableOpacity, SearchBar, useColorScheme, TextInput} from 'react-native'
import React, {useState} from 'react';
import { useNavigation} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {Ionicons} from '@expo/vector-icons';
import { useTheme } from './ThemeContent';
import * as ImagePicker from 'expo-image-picker'
import { Button } from 'react-native-web';


// const UserProfile = ({navigation}) => {
//  const navigate = (route) => navigation.navigate(route)

export default function EditProfile(){
  const navigate = useNavigation();
  const {isDarkmode} = useTheme();
  const [passwordVisible, setPasswordVisible] = useState(false); // set visibility for the eye icon
  
  const [profileImage, setProfileImage] = useState (require('../assets/image/cute_cartoon.jpg'));
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [postcode, setPostcode] = useState('');


  //function to get the change an image
  const pickImage = async() => {
  let result = await ImagePicker.launchImageLibraryAsync({

    mediaTypes: ImagePicker.MediaType.Images,
    allowsEditing: true,
    aspect: [4,3],
    quality: 1,
  });

  if (!result.canceled) {
    setProfileImage({uri: result.assets[0].uri});
  }
};

//function to handle profile updates
const handleUpdateProfile = () => {
  const updateFields = {
    firstName,
    lastName,
    email,
    phoneNumber,
    address,
    postcode
  };
navigate.navigate(EditProfile)
    if (firstName) updateFields.firstName = firstName;
    if (lastName) updateFields.lastName = lastName;
    if (email) updateFields.email = email;
    if (phoneNumber) updateFields.phoneNumber = phoneNumber;
    if (address) updateFields.address = address;
    if (postcode) updateFields.postcode = postcode; 

    console.log ("Updated:", updateFields);
    alert("Updates successsfully"); //show the confirmation message
    navigate.goBack(); //Go back to previous screen
};


     return (
          <View style = {[styles.profileContainer, isDarkmode && styles.darkmodeContainer]}>

          <TouchableOpacity onPress = {() => navigate.navigate('OwnerProfile')} style={styles.arrowContainer}>
              <View style = {styles.f_arrow}><Ionicons name = "arrow-back" size= {18} color = "black"/></View>
            </TouchableOpacity>

              {/* change a profile image */}
              <TouchableOpacity onPress={pickImage}>
              <Image source={profileImage} style = {styles.profileChange}/>
              <Ionicons name = "camera-outline" size = {24} color = "black" style = {styles.camIcon}/>
              {/* <Text style = {[styles.changeicon, isDarkmode && styles.darkText]}>Change Picture</Text> */}
              </TouchableOpacity>
            
              <TextInput style = {styles.userinput} placeholder='First Name' placeholderTextColor={'gray'}></TextInput>
              <TextInput style = {styles.userinput} placeholder='Last Name' placeholderTextColor={'gray'}></TextInput>
              <TextInput style = {styles.userinput} placeholder='email' placeholderTextColor={'gray'}></TextInput>
              <TextInput style = {styles.userinput} placeholder='Phone Number' placeholderTextColor={'gray'} keyboardType='phone-pad'></TextInput>
              <TextInput style = {styles.userinput} placeholder='Address' placeholderTextColor={'gray'} multiline = {true} numberOfLines={3}></TextInput>
              <TextInput style = {styles.userinput} placeholder='Enter Postcode' placeholderTextColor={'gray'} keyboardType='default'></TextInput>
              <TextInput style = {styles.userinput} placeholder='Change Password' placeholderTextColor={'gray'} secureTextEntry = {passwordVisible}></TextInput>



              <TouchableOpacity onPress={handleUpdateProfile} style= {styles.updateButton}>
                <Text style = {styles.updateText}>Update</Text>
              </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
    profileContainer: {  // css styling for userprofile 
        flex: 1,
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f8f9fa',
    },
    profileChange:{
      width: 170,
      height: 170,
      borderRadius: 100,
      marginTop: 50,
      borderWidth: 4,
      borderColor: "#A855F7"
    },
    
    //styling for the inputs
    userinput:{
      width: 100,
      borderRadius: 8,
      backgroundColor: 'white',
      padding: 20,
      width: '70%',
      paddingHorizontal: 10,
      color: '#000000',
      marginBottom: 20,
      marginLeft: 5,
    },
    camIcon:{
      left: 120,
      bottom: 15,
    },
    
    updateButton:{
      backgroundColor: "#A855F7",
      borderRadius: 50,
      padding: 20,
      width: 200,
      alignItems: 'center',
    },
    updateText:{
      color: 'white',
      fontSize: 16,
      fontWeight: 'bold'
    },
    f_arrow:{
      bottom: -40,
      right: 160
    }
    
})
  