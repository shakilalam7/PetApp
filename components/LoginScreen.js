import {View, Text, Image, StyleSheet,TextInput, TouchableOpacity} from 'react-native'
import React, {useState} from 'react'
import { StatusBar } from 'expo-status-bar'
import Animated, {FadeIn, FadeInUp, FadeOut} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import {Ionicons} from '@expo/vector-icons';
import { italic } from 'react-native-rapi-ui/constants/typography';

export default function LoginScreen(){
    const navigation = useNavigation();
    const [passwordVisible, setPasswordVisible] = useState(false); // set visibility for the eye icon
    const [seletRoles, setSelectedRoles] = useState(null)
    
    return(

        // background image
        <View style = {styles.container}>
            <Image style =  {styles.backgroundImage}
            source = {require('../assets/image/back.jpg')}/> 
            <StatusBar style="auto"/>

            
            {/* light */}
            <View style =  {styles.lightContainer}>
                <Animated.Image entering = {FadeInUp.delay(200).duration(1000).springify()}
                style = {styles.image1} 
                    source = {require('../assets/image/pexels-weekendplayer-132340-removebg-preview.png')}/>
                    
                <Animated.Image entering = {FadeInUp.delay(300).duration(1000).springify()} 
                style = {styles.image2} 
                source = {require('../assets/image/pexels-weekendplayer-132340-removebg-preview.png')}/>
            </View>


        { /* title and form */}
        <Text style = {styles.text}>Choose Login Type</Text>

        {/* form */}
        <View style = {styles.cardContainer}>
        
        {/* Minder Card */}
        <TouchableOpacity onPress={() => setSelectedRoles('Minder')}
        style = {styles.card}>
            <Image style = {styles.cardImage}
                source = {require('../assets/image/minder.png')}/>
                <Text style = {styles.cardText}> Minder</Text>
        </TouchableOpacity>
 
        {/* Owner Card */}
        <TouchableOpacity onPress={() => setSelectedRoles('Owner')}
        style = {styles.card}>
            <Image style = {styles.cardImage}
                source = {require('../assets/image/cute_dog.png')}/>
                 <Text style = {styles.cardText}> Owner</Text>
        </TouchableOpacity>
    </View>

    {seletRoles && (

        <View style = {styles.inputContainers}>
        <TextInput style = {styles.userinput} placeholder='username' placeholderTextColor={'white'}></TextInput>
        <TextInput style = {styles.passwordinput} placeholder='password' placeholderTextColor={'white'} secureTextEntry={!passwordVisible}/>

        <TouchableOpacity style= {styles.eyeIcon} onPress={() => setPasswordVisible(!passwordVisible)}>
   {/* eye icon */}
        <Ionicons 
            name = {passwordVisible ? 'eye' : 'eye-off'}
            size = {24}
            color= "#808080"
            />
        </TouchableOpacity>

        <View>
            <TouchableOpacity onPress={() => navigation.push('Recoverpassword')} style = {styles.linkButton}>
                <Text style = {styles.linkText}>Forgot Password (click here)</Text></TouchableOpacity>
        </View>

        <TouchableOpacity style = {styles.loginButton} onPress={() =>{
                if (seletRoles == 'Owner'){
                    navigation.push('OwnerProfile');
                }
                else if(seletRoles == 'Minder'){
                    navigation.push('MinderProfile');
                }}}>

                 <Text style = {styles.LoginbuttonText}> Login as {seletRoles}</Text>
                </TouchableOpacity>
            </View>

    )}
        <View >
            <Text style = {styles.buttonTexts}> New user? Create an account</Text>
        </View>

            <TouchableOpacity onPress={() => navigation.push('SignUp')} style = {styles.usersignup}>
            <Text style = {styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
        </View>

    );
}

// css styling
const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent: 'center',
        alignContent: 'center',
        backgroundColor: '#EC9706'
        
    },
    backgroundImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        resizeMode: 'cover',
    },
    lightContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: -2,
    },
    image1:{
        height: 180,
        width: 70,
        marginTop: 100,
        opacity: 0.7,
    },
    image2: {
        height: 160,
        width: 70,
        marginTop: 150,
        opacity: 0.6,
    },

    text: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    cardContainer:{
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        marginTop: 40,
        paddingHorizontal: 20,
    },
    card:{
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 10,
        padding: 20,
        marginHorizontal:10,
        alignItems:'center',
        width:150,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5, // effect for andriod 
    },
    eyeIcon: {
        left: 320,
        bottom: 50
    },
    cardImage:{
        width: 160,
        height: 100,
        left: -10,
        marginBottom:10,
        borderRadius: 50
    },
    cardText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333'
    },
    inputContainers:{
        marginTop: 30,
        width: '100%',
        paddingHorizontal: 20,
        justifyContent: 'center',
    },
    userinput: {
        height: 50,
        borderWidth: 1,
        borderRadius: 10,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
    passwordinput: {
        height: 50,
        borderWidth: 1,
        borderRadius: 10,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
    loginButton: {
        backgroundColor: 'blue',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },

    LoginbuttonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white'
    },

    usersignup: {
        position: 'absolute',
        color: '#007BFF',
        backgroundColor: 'blue',
        fontSize:20,
        padding: 15,
        width: '30%',
        borderRadius: 30,
        alignItems: 'center',
        margin: 150,
        bottom: -70
    },
    linkText: {
        left: 170,
        bottom: 30,
        padding: 2,
        textDecorationLine: 'underline',
        fontStyle: 'italic'
    },
    buttonTexts: {
        top: 30,
        textAlign: 'center',
    },
    buttonText:{
        fontWeight: 'bold',
        color: 'white',
        fontSize: 15
    }
    


});


//     ImageRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         width: '100%',
//         position: 'absolute',
//         top: 100,
//         zIndex:10,
//     },
//     image2: {
//         height:160,
//         width:65,
//     },

//     image1: {
//         height: 225,
//         width:90
//     },
//     text: {
//         color: 'white',
//         fontSize: 24,
//         fontWeight: 'bold',
//         marginTop: -250,
//         display:'flex',
//         textAlign: 'center',
//         marginBottom: 20,

//     },

//     form:{
//         width: '100%',
//         alignItems:'center',
//     },

//     userinput: {
//         borderRadius: 8,
//         backgroundColor: '#fff',
//         height: 50,
//         paddingHorizontal: 10,
//         color: '#000',
//         marginBottom: 30,
//     },

//     passwordContaniner:{
//         flexDirection:'row',
//         alignItems: 'center',
//         borderRadius: 8,
//         backgroundColor: '#fff',
//         height: 50,
//         paddingHorizontal: 10,
//         color: '#fff',
//         marginBottom: 90,

//     },
//     eyeIcon: {

//         position: 'absolute',
//         right:30,
//         marginTop: 430,

//     },
 

//     usersubmit: {
//         borderRadius: 5,
//         backgroundColor: 'purple',
//         width: 90,
//         fontSize:20,
//         padding: 12,
//         marginTop: 5,
//         margin: 150,
//         alignItems: 'center'
//     },

//     buttonText: {
//         fontSize: 16,
//         fontWeight:'bold',
    
//     },
    
//     buttonTexts: {
//         fontSize: 16,
//         fontStyle:'italic',
//         marginTop:-6,
//         margin: 80,
//     },

//     usersignup: {
//         borderRadius: 5,
//         backgroundColor: 'green',
//         width: 90,
//         fontSize:20,
//         padding: 12,
//         marginTop: -45,
//         margin: 150,
//         alignItems: 'center'
//     },

//     linkText: {
//         textDecorationLine: 'underline',
//         fontSize: 14,
//         fontStyle: 'italic',
//         fontWeight: 'bold',
//         marginTop: -130,
//         margin: 100,  
//     },
//     dogfootContainer:{
//         justifyContent: 'center',
//         alignItems: 'center',
//         marginVertical:10,
//         position: 'absolute',
//         top: '73%',
//         left: '60%',

//     },

//     dogfoot: {
//         width: 90,
//         height: 100,
//     },

//     dogfoots: {
//         width: 90,
//         height: 100,
//         top: '2%',
//         left: '-180%',
//     }
    

// });

