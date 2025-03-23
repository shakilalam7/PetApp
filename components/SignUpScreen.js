import {View, Text, Image, StyleSheet,TextInput, TouchableOpacity} from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import Animated, {FadeIn, FadeInUp, FadeOut} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

export default function SignUpScreen(){
    const navigation = useNavigation();
    return(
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
       </View>

       <View >
        <TextInput style = {styles.userinput} placeholder='Email' placeholderTextColor={'white'}></TextInput>
       </View>

        <View >
        <TextInput style = {styles.passwordinput} placeholder='Password' secureTextEntry placeholderTextColor={'white'}/>
        </View>

        <View >
        <TextInput style = {styles.c_passwordinput} placeholder='Confirm password' secureTextEntry placeholderTextColor={'white'}/>
        </View>
    </View>

        <View >
        <TouchableOpacity style = {styles.usersubmit}>
            <Text style = {styles.buttonText}>SignUp</Text></TouchableOpacity>
            </View>
        

         <View >
            <TouchableOpacity style = {styles.linkButton}>
                <Text style = {styles.buttonTexts}>Already have an account?</Text></TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => navigation.push('Login')} style = {styles.userlogin}>
            <Text style = {styles.loginText}>Login Here</Text>
            </TouchableOpacity>
        </View>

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
        bottom: 610,
        display:'flex',
        left: 150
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
        bottom: -150,
        paddingHorizontal: 10,
        marginBottom: 25,
        left: 30,
    },
    passwordinput: {
        height: 50,
        width: '90%',
        borderWidth: 1,
        borderRadius: 10,
        bottom: -150,
        marginBottom: 25,
        paddingHorizontal: 10,
        left: 30
    },

    c_passwordinput: {
        height: 50,
        width: '90%',
        borderWidth: 1,
        borderRadius: 10,
        bottom: -150,
        paddingHorizontal: 10,
        marginBottom: 25,
        left: 30
      
    },

    usersubmit: {
        position: 'absolute',
        color: '#007BFF',
        backgroundColor: 'blue',
        fontSize:20,
        padding: 15,
        width: '30%',
        borderRadius: 30,
        alignItems: 'center',
        margin: 130,
        top: 30
    },
    

    buttonText: {
        fontSize: 16,
        fontWeight:'bold',
    
    },
    
    buttonTexts: {
        fontSize: 16,
        fontStyle:'italic',
        top: 162,
        right: 50,
        margin: 90,

    },

    userlogin: {
        position: 'absolute',
        color: '#007BFF',
        fontSize:20,
        padding: 15,
        width: '30%',
        borderRadius: 30,
        alignItems: 'center',
        margin: 205,
        bottom: -70,
        left: 10,
    },

    loginText:{
        color: 'blue',
        fontWeight: 'bold',
        fontSize: 17,
        top: 45,
    },

    linkText: {
        textDecorationLine: 'underline',
        fontSize: 14,
        fontStyle: 'italic',
        fontWeight: 'bold',
        marginTop: -130,
        margin: 100,  
    },
    
    dogfootContainer:{
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical:10,
        position: 'absolute',
        top: '73%',
        left: '60%',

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

