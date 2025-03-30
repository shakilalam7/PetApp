import {View, Text, Image, StyleSheet,ScrollView, TouchableOpacity, SearchBar, useColorScheme, TextInput} from 'react-native'
import React, {useState} from 'react';
import { useNavigation} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {Ionicons} from '@expo/vector-icons';
import { useTheme } from './ThemeContent';
import * as ImagePicker from 'expo-image-picker'
import { Button } from 'react-native-web';

export default function BookingScreen() {
    const navigate = useNavigation();
    const {isDarkmode} = useTheme();
    
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [service, setService] = useState('');
  
    const handleUpdateProfile = () => {
      const updateFields = {
        firstName,
        lastName,
        email,
        phoneNumber,
        service
  
      };
    navigate.navigate(EditProfile)
        if (firstName) updateFields.firstName = firstName;
        if (lastName) updateFields.lastName = lastName;
        if (email) updateFields.email = email;
        if (phoneNumber) updateFields.phoneNumber = phoneNumber;

    
        console.log ("Updated:", updateFields);
        alert("Updates successsfully"); //show the confirmation message
        navigate.goBack(); //Go back to previous screen
    };
    
    
  return (
    <View>
      <Text>BookingScreen</Text>
    </View>
  )
}