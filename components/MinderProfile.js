import {View, Text, Image, StyleSheet,TextInput, TouchableOpacity} from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import Animated, {FadeIn, FadeInUp, FadeOut} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function MinderProfile() {
   const navigation = useNavigation();
      return (
      <View>
        <Text style = {styles.text}>Profile</Text>
  
      <View >
          <TouchableOpacity onPress={() => navigation.push('OwnerProfile')} style = {styles.ownerButton}>
              <Text style = {styles.buttonText}>Owner</Text></TouchableOpacity>
              </View>
      
          <View>
              <TouchableOpacity onPress={() => navigation.push('MinderProfile')} style = {styles.minderButton}>
                  <Text style = {styles.buttonText}>Minder</Text></TouchableOpacity>
              </View>
  
              <TouchableOpacity onPress={() => navigation.push('Login')} style = {styles.back}>
              <Text style = {styles.backtext}>Back to Login</Text>
              </TouchableOpacity>
  
          </View> 
              
     );
  }
  
  const styles = StyleSheet.create({
   
      ownerButton: {
          borderRadius: 5,
          backgroundColor: '#A94064',
          width: 170,
          padding: 25,
          margin: 110,
          marginBottom: -90,
          alignItems: 'center'
      },
  
      minderButton: {
          borderRadius: 5,
          backgroundColor: '#A94064',
          width: 170,
          padding: 25,
          margin: 110,
          alignItems: 'center'
      },
  
      text:{
          padding: 80,
          backgroundColor: 'gray',
          fontWeight: 'bold',
          fontStyle: 'italic'
      },
      buttonText: {
          color: 'white',
          fontWeight: 'bold',
          fontSize: 30,
      },
      back:{
          borderRadius: 5,
          backgroundColor: 'gray',
          width: 180,
          padding: 5,
          margin: 110,
          alignItems: 'center',
          marginTop: -14,
      },
      backtext: {
          fontSize: 20,
          fontWeight: 'bold'
      }
  })