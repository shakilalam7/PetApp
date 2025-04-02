import { View, Text, StyleSheet,TouchableOpacity } from 'react-native'
import React from 'react'

const BookingApprovalScreen = ({ route, navigation }) => {
    const {selectedDate, selectedActivity} = route.params || {};

    const approveBooking =() => {
        alert(`Booking for ${selectedActivity || 'N/A'} on ${selectedDate || 'N/A'} approved.`);
        navigation.goBack();
    };

    const declineBooking =() => {

        alert(`Booking for ${selectedActivity || 'N/A'} on ${selectedDate || 'N/A'} decline.`);
        navigation.goBack();
    };

  return (
      <View style={styles.container}>
            <Text style = {styles.heading}>Booking Details</Text>
            <Text style = {styles.text}>Date: {selectedDate || 'N/A'}</Text>
            <Text style = {styles.text}>Activity: {selectedActivity || 'N/A'}</Text>

        <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button} onPress={approveBooking}>
            <Text style={styles.buttonText}>Approve</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={declineBooking}>
            <Text style={styles.buttonText}>Decline</Text>
        </TouchableOpacity>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: 'center',
        padding:20
      },

      heading: {
        fontSize:24,
        fontWeight:'bold',
        marginBottom:30,
      },

      text:{
        fontSize:18,
        marginBottom: 15
      },

      buttonsContainer:{
        flexDirection: 'row',
        marginTop:20,
      },

      button:{
        // backgroundColor: '#3498db',
        backgroundColor: '#A855F7',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius:8,
        margin:10
      },

      buttonText:{
        color:'#fff',
        fontSize: 16,
      },
});

export default BookingApprovalScreen;