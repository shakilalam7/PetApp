import React,{useState} from 'react';
import {Button, TextInput, Alert, StyleSheet, View, TouchableOpacity, Text, Linking} from 'react-native';
import { send } from '@emailjs/react-native';
import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"


export default function EmergencyService(){
    const navigation = useNavigation()
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSend = async () => {
        const templateParams = {
            name: name,
            email: email,
            message:message,
        };
        if (!name || !email|| !message){
            Alert.alert('Error', 'Please fill out all the fields before submitting form')
            return;
        };

        try{
            await send(
              'service_hgsmv4m',
              'template_aibp4ve',
              templateParams,
              {
                publicKey: 'hZ5MG3KKtS3vnvcBV',
              }
            );

            Alert.alert('Sucess', ' Message sucessfully sent');
        }
        catch(error){
            console.error('Message error', error);
            Alert.alert('Error', error.text || 'Failed to send');
        }
    };



    return(

        <View style={styles.container}>
            <Text style={styles.header}>Emergency Contact</Text>
            <TextInput style={styles.input} placeholder='Your Name' 
            value = {name} onChangeText={setName} placeholderTextColor="#888"/>
        
        <TextInput style={styles.input} placeholder='Enter Your email' 
            value = {email} onChangeText={setEmail} placeholderTextColor="#888" keyboardType='email-address'/>
            

        <TextInput style={[styles.input, styles.message]} placeholder='Description of the incident' 
            value = {message} onChangeText={setMessage} placeholderTextColor="#888" multiline/>
        
        <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleSend}>
            <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.E_button}>
            <Ionicons name="arrow-back" size={20} color="black"/>
        </TouchableOpacity>
        </View>
        </View>

    ); 
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    header:{
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        bottom: 20
    },

    input:{
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth:1,
        borderColor: '#ccc',
        marginBottom: 12,
        padding:10,
        fontSize: 16,
        elevation: 2
    },

    message:{
        height:100,
        textAlignVertical: 'top',
    },

    buttonContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop:20
    },

    button:{
        backgroundColor: '#e53935',
        padding: 15,
        borderRadius:8,
        alignItems: 'center',
        marginHorizontal: 50,
        elevation: 5
    },
    buttonText:{
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    },

    E_button:{
        backgroundColor: '#1E90FF',
        padding: 15,
        borderRadius:8,
        alignItems: 'center',
        marginHorizontal: 45,
        elevation: 5,
        paddingRight: '30'
    },

})