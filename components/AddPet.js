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

export default function AddPet(){
  const navigate = useNavigation();
  const {isDarkmode} = useTheme();
  const [petName, setPetName] = useState(''); 
  const [petImage, setPetImage] = useState(null); 
  const [petAge, setPetAge] = useState(''); 
  const [petDescription, setPetDescription] = useState(''); 
  const [petWeight, setPetWeight] = useState(''); 
  const [petGender, setPetGender] = useState(''); 
  
  //function to get the change an image
  const pickImage = async() => {
  let result = await ImagePicker.launchImageLibraryAsync({

    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4,3],
    quality: 1,
  });

  if (!result.canceled) {
    setPetImage(result.assets[0].uri);
  }
};

//function to handle profile updates
const handleUpdateProfile = () => {
  const updateFields = {
    petName,
    petAge,
    petDescription,
    petWeight,
    petGender
  };
  
navigate.navigate(AddPet)
    if (petName) updateFields.petName = petName;
    if (petAge) updateFields.petAge = petAge;
    if (petDescription) updateFields.petDescription = petDescription;
    if (petWeight) updateFields.petWeight = petWeight;
    if (petGender) updateFields.petGender = petGender;

    console.log ("Added:", updateFields);
    alert("Added successsfully"); //show the confirmation message
    navigate.goBack(); //Go back to previous screen
};


     return (
          <View style = {[styles.profileContainer, isDarkmode && styles.darkmodeContainer]}>

          <TouchableOpacity onPress = {() => navigate.navigate('OwnerProfile')} style={styles.arrowContainer}>
              <View style = {styles.f_arrow}><Ionicons name = "arrow-back" size= {18} color = "black"/></View>
            </TouchableOpacity>

              {/* change a profile image */}
              <TouchableOpacity onPress={pickImage} style = {styles.imagePicker}>
                {petImage ? (
              <Image source={{uri: petImage}} style = {styles.petImage}/>
              ) : (
              <View style= {styles.imagePlaceholder}>
              <Ionicons name = "camera-outline" size = {40} color = "gray"/>
              <Text style ={styles.imageText}> Upload Image</Text>
              </View>
              )}
              </TouchableOpacity>
            
              <TextInput style = {styles.userinput} placeholder='Enter Pet Name' value = {petName} onChangeText={setPetName} placeholderTextColor={'gray'}></TextInput>
              <TextInput style = {styles.userinput} placeholder='Enter Pet Age' placeholderTextColor={'gray'}></TextInput>
              <TextInput style = {styles.userinput} placeholder='Enter Pet Weight' placeholderTextColor={'gray'}></TextInput>
              <TextInput style = {[styles.userinput, styles.desciptionInput]} placeholder='Description On your Pet' placeholderTextColor={'gray'} multiline></TextInput>
              <TextInput style = {styles.userinput} placeholder='Enter Gender' placeholderTextColor={'gray'}></TextInput>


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
    darkMode: {
        backgroundColor: '#333'
    },

    imagePicker:{
      alignItems: 'center',
      justifyContent: 'center',
      width: 150,
      height: 150,
      borderRadius: 75,
      marginTop: 60,
      marginBottom: 20,
      borderWidth: 4,
      borderColor: "blue"
    },
    petImage: {
        width: 150,
        height: 150,
        borderRadius: 75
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
    updateButton:{
      backgroundColor: "blue",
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
    },
    imageText: {
        fontSize: 14,
        color: 'gray'
    },
    imagePlaceholder: {
        left: 20
    },
    imageText: {
        right:17,
        color: 'gray'
    }
    
})
  