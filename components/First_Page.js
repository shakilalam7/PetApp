import {View, Text, Image, StyleSheet,TextInput, TouchableOpacity} from 'react-native'
import React, {useState} from 'react'
import { StatusBar } from 'expo-status-bar'
import Animated, {FadeIn, FadeInUp, FadeOut} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import {Ionicons} from '@expo/vector-icons';

export default function First_Page() {
    const navigation = useNavigation();

  return (
    <View style = {styles.container}>

      <Text style = {styles.text}>Ready to Explore</Text>

      <View style = {styles.text_boarder}>

      <Text style = {styles.summary}>Discover the best pet minder around you. Find trustworthy
      pet sitters and book your next pet care experience.</Text>
         </View>


       <TouchableOpacity onPress={() => navigation.push('Login')} style = {styles.explore}>
            <Text style = {styles.buttonText}>Explore</Text>
        </TouchableOpacity>

        <View style = {styles.card}>
        <Image style = {styles.image1} 
            source = {require('../assets/image/cute_dog.png')}/></View>

    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: '#EC9706'
    },

    explore:{
        backgroundColor: 'blue',
        padding: 15,
        borderRadius: 30,
        margin: 100,
        alignItems: 'center',
        top: 500,
    },

    buttonText :{
        color: 'white',
        fontWeight: 'bold', 
    },

    text : {
        top: 500,
        fontFamily: 'Poppins',
        fontWeight: 'bold',
        fontSize: 20,
        color: 'white',
        left: 120,
        padding: 10
    },
    summary:{
        color: 'white',
        top: 510,
        textAlign: 'center',
        marginLeft: 40,
        marginRight: 40
    },
    image1:{
        resizeMode: 'contain',
        width: '60%',
        margin: 80,
        bottom: 200
    },
    

})

