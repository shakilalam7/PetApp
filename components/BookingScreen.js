import {View, Text, Image, StyleSheet,ScrollView, TouchableOpacity, SearchBar, useColorScheme, TextInput, Modal} from 'react-native'
import React, {useState} from 'react';
import { useNavigation} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {Ionicons} from '@expo/vector-icons';
import { useTheme } from './ThemeContent';
import * as ImagePicker from 'expo-image-picker'
import { Button, FlatList } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function BookingScreen() {
    const navigate = useNavigation();
    const {isDarkmode} = useTheme();
    const [name, setname] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [service, setService] = useState('');
    const [minder, setminder] = useState(null);
    const [showMinderModal, setShowMinderModal] = useState (false);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [date, setDate] = useState(new Date());

    const services = ['Dog Walking', 'Dog Boarding', 'Vet Service', 'Grooming'];
    const minders = ['Line', 'Me', 'Hanny', 'Grace'];
    const paymentMethods = ['Credit Card', 'Apple Pay', 'Google Pay'];

  
    const onConfirmBooking = () => {
      alert(`Booking Confirmed for ${service} with ${minder} on ${date.toDateString()}`);
    };
    
  return (

    <View style = {styles.container}>
      <Text style = {styles.title}>Booking an Appointment</Text>

      <Text style = {styles.label}>Select Service</Text>

    <View style = {styles.flatListContainer}>
    <FlatList data={services} horizontal 
    keyExtractor ={item => item} 
      renderItem={({item}) => (
      <TouchableOpacity style={[styles.serviceButton, service === item && styles.selectedButton]} onPress={() => setService(item)}>
        <Text>{item}</Text>
      </TouchableOpacity>
    )}
 />
 </View>
  
    {/* select date for the booking */}
    <Text style = {styles.label}>Select Date & Time</Text>
    <TouchableOpacity onPress={() => setShowDatePicker(true)} style = {styles.dateButton}>
      <Ionicons name = "calendar-outline" size={20}/>
      <Text>{date.toDateString()}</Text>
      </TouchableOpacity>
        
        {showDatePicker && (
          <DateTimePicker value = {date} 
            mode = "date" 
            display= "default" 
            onChange={(event, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) setDate(selectedDate)
            }}
          />
        )}


    {/* <Text style = {styles.label}>Choose a Minder</Text>
        <TouchableOpacity onPress={() => setShowMinderModal(true)} style = {styles.minderButton}>
          <Text>{minder || 'Select a minder'}</Text>
        </TouchableOpacity> */}

        <Text style = {styles.label}>Choose a Minder</Text>
        <TouchableOpacity onPress={() => navigate.navigate('AvailableMinders', {onselectMinder: setminder})} style = {styles.minderButton}>
          <Text style={styles.minderTitle}>{minder || 'Select a minder'}</Text>
        </TouchableOpacity>

    <Modal visible = {showMinderModal} animationType= "slide">
          <View style = {styles.modalContent}>
            <FlatList data = {minders} keyExtractor={item => item} renderItem={({item}) => (
              <TouchableOpacity onPress={() => { setminder(item); setShowMinderModal(false);}}>
                <Text style={styles.minderItem}>{item} </Text>
              </TouchableOpacity>
          )}
        /> 

      <Button title= 'Close' onPress={() => setShowMinderModal(false)}/> 
      </View>
    </Modal>


    <Text style = {styles.label}> Your Details</Text>
    <TextInput style = {styles.userinput} placeholder='Full Name' placeholderTextColor={'gray'} value={name} onChangeText={setname}></TextInput>
    <TextInput style = {styles.userinput} placeholder='Email' placeholderTextColor={'gray'}  value={email} onChangeText={setEmail}></TextInput>


    <Text style = {styles.label}>Payment Method</Text>

    <View style = {styles.flatListContainer}>

    <FlatList data={paymentMethods} 
    horizontal keyExtractor={item => item} 
    contentContainerStyle = {{paddingHorizontal: 5}}
    renderItem={({item}) => (
      <TouchableOpacity style={[styles.serviceButton, paymentMethod === item && styles.selectedButton]} onPress={() => setPaymentMethod(item)}>
        <Text>{item}</Text>
      </TouchableOpacity>
    )}
    />
    </View>
     

  <TouchableOpacity style={styles.confirmButton} onPress={onConfirmBooking}>
    <Text style = {styles.confirmText}>Confirm Booking</Text>
  </TouchableOpacity>
    
</View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding:20,
  },
  title: {
    fontSize: 24,
    fontWeight:'bold',
    textAlign: 'center',
    marginBottom: 80,
    top: 60
  },
  label: {
    fontSize:16,
    fontWeight: 'bold',
    marginTop:10,
  },

  serviceButton: {
    padding:10,
    margin: 5,
    backgroundColor: '#EC9706',
    borderRadius: 5
  },

  selectedButton: {
    backgroundColor: 'blue'
  },
  
  dateButton: {
    flexDirection:'row',
    alignItems: 'center',
    padding: 10,
    marginVertical: 5,
    borderRadius: 5
  },

  minderTitle: {
    fontSize: 15,
    fontWeight: 'bold'
  },

  minderButton: {
    padding: 10,
    backgroundColor: 'white',
    marginVertical: 5,
    borderRadius: 5,
    borderWidth: 3,
    borderColor: '#A855F7'
  },

  modalContent: {
    padding: 20,
    backgroundColor: 'orange',
    flex: 1,
  },
  minderItem: {
    padding: 10,
    fontSize: 16,
    borderBottomWidth:3
  },
  confirmButton:{
    padding:15,
    backgroundColor: 'blue',
    marginTop: 20,
    alignItems: 'center',
    borderRadius: 5,
  },

  confirmText: {
    color: 'white',
    fontWeight: 'bold'
  },

  userinput: {
    borderWidth: 1,
    borderColor:'green',
    padding: 10,
    marginVertical: 5,
    borderRadius: 5
  },

  flatListContainer: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  }
})