import {View, Text, Image, StyleSheet,ScrollView, TouchableOpacity, SearchBar, useColorScheme, Modal, FlatList} from 'react-native'
import React, {useState} from 'react';
import { useNavigation} from '@react-navigation/native';
import {Ionicons} from '@expo/vector-icons';
import { Animated } from 'react-native';


export default function PetDetails({route}) {
    const navigation = useNavigation();
    const { petName = "Unknown", petImage, petAge, petWeight, petSex, petAbout } = route.params || {};
    
  return (
    <View style = {styles.container}>
        <TouchableOpacity onPress = {() => navigation.navigate('OwnerProfile')} style={styles.arrowContainer}>
              <View style = {styles.f_arrow}><Ionicons name = "arrow-back" size= {18} color = "black"/></View>
            </TouchableOpacity>

        {petImage && <Image source={typeof petImage === 'string' ? {uri:petImage} : petImage} style = {styles.petImage}/>}
        <Text style = {styles.petName}>{petName || 'No Details Provided'}</Text>


    {/* pet Details */}
    <View style = {styles.petInfoContainer}>
    <Text style = {[styles.petInfo, styles.age]}>Age {petAge || "             0.5 years"}</Text>
    <Text style = {[styles.petInfo, styles.weight]}>Weight {petWeight || "        10 Kg"}</Text>
    <Text style = {[styles.petInfo, styles.sex]}>Sex {petSex || "             Female"}</Text>
    </View>

    <View style = {styles.aboutContainer}>
    <Text style ={styles.petAboutTitle}> About {petName} </Text>
    <Text style ={styles.petAboutText}> Pet Marco is a Welsh Corgi is a cattle dog & breed
        that originated, Wales. It is one of two breeds known as Welsh Corgi descends from the Teckel family of dogs.</Text>
    </View>


    <TouchableOpacity style = {styles.bookButton} onPress={() => navigation.navigate('BookingScreen', {petName})}>
    <Text style = {styles.bookButtonText}> Book an Appointment</Text>
    </TouchableOpacity>
    </View>

  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor:'#fff',
        padding: 20
    },

    petImage: {
        width:200,
        height: 200,
        borderRadius: 100,
        marginBottom: 20,
        borderWidth: 4,
        borderColor: "#1E90FF"
        },
    
    petName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10
    },
    petInfoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        marginTop: 10,
        paddingHorizontal: 10,
    },
    petInfo: {
        fontSize:16,
        color: 'black',
        padding: 10,
        borderRadius: 10,
        fontWeight: 'bold',
        textAlign: 'center',
        flex: 1,
        marginHorizontal: 5
    },

    // arrow back 
    f_arrow:{
        bottom: 80,
        right: 170
      },
      age: {
        backgroundColor: 'rgb(245,218,189)'
      },
      weight: {
        backgroundColor: 'rgb(217, 186, 247)'
      },
      sex: {
        backgroundColor: 'rgb(186, 201, 166)'
      },
    
    aboutContainer: {
        // backgroundColor: 'rgb(173, 152, 152)',
        // backgroundColor:'#D4EAE1',
        width: '100%',
        top: 20,
        borderTopLeftRadius: 10,
        marginTop: 20,
        flexShrink: 1,
        padding: 10

    },
    petAboutTitle:{
        fontWeight: 'bold',
        fontSize: 20,
        textAlign: 'center'
    },
    petAboutText: {
        fontSize: 16,
        textAlign: 'justify',
        padding: 10,
        lineHeight: 24
    },

     //styling for the button
     bookButton: {
        marginTop: 80,
        backgroundColor: '#1E90FF',
        padding: 26,
        borderRadius: 10,
        width: '80%',
        alignItems: 'center',
    },
    bookButtonText: {
        color: 'white',
        fontWeight: 'bold'
    },

    
});