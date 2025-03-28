import {View, Text, Image, StyleSheet,TextInput, TouchableOpacity} from 'react-native'
import React, { useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import Animated, {FadeIn, FadeInUp, FadeOut} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { Menu, Button, Divider, Provider } from 'react-native-paper';

export default function SignUpScreen(){
    const navigation = useNavigation();
    const [visible, setVisible] = useState(false);
    const [role, setRole] = useState('Register as');

    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    return(

        <Provider>
        <View style = {styles.container}>
            {/* <Image style =  {styles.backgroundImage}
            source = {require('../assets/image/back.jpg')}/> */}
            
            <StatusBar style="auto"/>
            
            {/* light */}
            <View style =  {styles.ImageRow}>
                <Animated.Image entering = {FadeInUp.delay(200).duration(1000).springify()}
                style = {styles.image1} 
                    source = {require('../assets/image/pexels-weekendplayer-132340-removebg-preview.png')}/>


                <Animated.Image entering = {FadeInUp.delay(300).duration(1000).springify()} 
                style = {styles.image2} 
                source = {require('../assets/image/pexels-weekendplayer-132340-removebg-preview.png')}/>
            </View>

        { /* title and form */}
        <Text style = {styles.text}>
            SignUp
            </Text>

        {/* form */}
    <View style = {styles.signInContainer}>
        <View >
        <TextInput style = {styles.userinput} placeholder='Username' placeholderTextColor={'white'}></TextInput>
        <TextInput style = {styles.userinput} placeholder='Email' placeholderTextColor={'white'}></TextInput>
        <TextInput style = {styles.passwordinput} placeholder='Password' secureTextEntry placeholderTextColor={'white'}/>
        <TextInput style = {styles.c_passwordinput} placeholder='Confirm password' secureTextEntry placeholderTextColor={'white'}/>
        </View>
    </View>

    {/* drop down button */}

    <View style = {styles.dropdownContainer}>
        <Menu visible = {visible} onDismiss = {closeMenu}
        anchor = {
            <Button mode='contained' onPress = {openMenu} style = {styles.dropdownButton}>
                {role}
            </Button>
        }>
            <Menu.Item onPress={() => { setRole('Register as Minder'); closeMenu(); }} title = "Register as Minder" style = {styles.signupText}/>
                <Divider/>
                <Menu.Item onPress={() => { setRole('Register as Owner'); closeMenu(); }} title = "Register as Owner" style = {styles.signupText}/>
                </Menu>
            </View>

    <Text style = {styles.orText}>OR</Text>

    <View style = {styles.buttonContainer}>
        <TouchableOpacity style = {styles.usersubmit}>
            <Text style = {styles.buttonText}>SignUp</Text></TouchableOpacity>
   
            <TouchableOpacity style = {styles.linkButton}>
                <Text style = {styles.buttonTexts}>Already have an account?</Text></TouchableOpacity>
        
            <TouchableOpacity onPress={() => navigation.push('Login')} style = {styles.userlogin}>
            <Text style = {styles.loginText}>Login Here</Text>
            </TouchableOpacity>
        </View>
      </View>
    </Provider>

    );
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent: 'center',
        alignContent: 'center',
        backgroundColor: '#EC9706'
    },
    
    backgroundImage: {
    },

    signInContainer: {
        padding: 10,
        cursor: 'pointer'
  
    },

    ImageRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        position: 'absolute',
        top: 100,
        zIndex:20,
        elevation: 20,
    },
    image2: {
        height:160,
        width:65,
        zIndex: 20,
        elevation: 20
    },

    image1: {
        height: 225,
        width:90,
        zIndex: 20,
        elevation: 20
    },
    text: {
        position: 'absolute',
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        bottom: 700,
        display:'flex',
        left: 160
    },

    form:{
        width: '100%',
        alignItems:'center',
    },

    userinput: {
        height: 50,
        width: '90%',
        borderWidth: 1,
        borderRadius: 10,
        bottom: -300,
        paddingHorizontal: 10,
        marginBottom: 15,
        left: 30,
    },
    passwordinput: {
        height: 50,
        width: '90%',
        borderWidth: 1,
        borderRadius: 10,
        top: 295,
        marginBottom: 25,
        paddingHorizontal: 10,
        left: 30
    },

    c_passwordinput: {
        height: 50,
        width: '90%',
        borderWidth: 1,
        borderRadius: 10,
        bottom: -286,
        paddingHorizontal: 10,
        marginBottom: 25,
        left: 30
    },

    usersubmit: {
        backgroundColor: 'blue',
        fontSize:20,
        padding: 15,
        width: '30%',
        borderRadius: 30,
        alignItems: 'center',
        marginBottom: 20,
        top: 155,
        right: 1,
    },
    buttonContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,

    },

    buttonText: {
        fontSize: 16,
        fontWeight:'bold',
        color: 'white'
    },
    
    buttonTexts: {
        fontSize: 16,
        fontStyle:'italic',
        top: 100,
        right: 50,
        margin: 90,
    },

    userlogin: {
        fontSize:20,
        padding: 15,
        width: '30%',
        borderRadius: 30,
        alignItems: 'center',
    },

    loginText:{
        color: 'blue',
        fontWeight: 'bold',
        fontSize: 17,
        top: -25,
        left: 90
    },

    linkText: {
        textDecorationLine: 'underline',
        fontSize: 14,
        fontStyle: 'italic',
        fontWeight: 'bold',
        marginTop: -130,
        margin: 100,  
    },

    // dropdown styling
    dropdownContainer:{
        alignItems: 'center',
        marginBottom: 20,
        paddingTop: 180,
        top: 140,
        position: 'relative'
    },

    dropdownButton:{
        backgroundColor: 'blue',
        width: '80%',
        padding: 5,
        borderRadius: 30
    },

    orText:{
        left: 200,
        top: 150,
        fontWeight: 'bold',
        fontSize: '20'
    },

    dogfootContainer:{
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical:10,
        position: 'absolute',
        top: '73%',
        left: '70%',

    },
    dogfoot: {
        width: 90,
        height: 100,
    },

    dogfoots: {
        width: 90,
        height: 100,
        top: '2%',
        left: '-180%',
    }
    

});

