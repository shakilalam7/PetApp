import { View, Text,StyleSheet } from 'react-native'
import React from 'react'


const UserProfile = ({navigation}) => {
 const navigate = (route) => navigation.navigate(route)

  return (
    <View>
       <Text style = {styles.text}>MyProfile</Text>
        <Image style = {styles.image1} 
            source = {require('../assets/image/pexels-weekendplayer-132340-removebg-preview.png')}/>
    </View>
  );
}
export default UserProfile


const styles = StyleSheet.create({

   text: {
    fontSize: 30,
    fontWeight: 'bold',
   },
     
  })
  