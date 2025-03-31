import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, FlatList, Modal } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"


const minders = [
    {id: "1", name: "Hanny Zoe", image: require('../assets/image/minder.png'), price: "£20/hr", description:"Love pets and has 4 years of experience",  liked: false},
    {id: "2", name: "Zabby Joe", image: require('../assets/image/fish.jpg'), price: "£30/hr", description:"Love pets and has 4 years of experience",  liked: false},
    {id: "3", name: "Love Voe", image: require('../assets/image/parrot.jpg'), price: "£35/hr", description:"Love pets and has 4 years of experience",  liked: false},
    {id: "4", name: "Josh Joe", image: require('../assets/image/dog-removebg-preview.png'), price: "£40/hr", description:"Love pets and has 4 years of experience",  liked: false},
  ];

export default function AvailableMinders({route}) {

    const navigation = useNavigation();
    const [minderData, setMinderData] = useState(minders);
    const {onSelectedMinder} = route.params || {}

    const handleSelectedMinder = (minder) => {
        if (onSelectedMinder) {
            onSelectedMinder(minder.name);
        }

        navigation.goBack();
    }

    //Function to handle liking a minder
    const toggleLike = (id) => {
        const updatedMinders = minderData.map(minder =>
            minder.id === id ?{...minder, liked: !minder.liked } : minder
        );
        setMinderData(updatedMinders);
    };

  return (
        <View style={styles.container}>
  
        <TouchableOpacity onPress={() => navigation.goBack()}>
        <View style = {styles.f_arrow}><Ionicons name="arrow-back" size={24} color="black"/></View>
        </TouchableOpacity>

        <Text style= {styles.header}>Available Minders</Text>

    
        <FlatList data = {minderData} keyExtractor={(item) => item.id}
              renderItem={({item}) => (

                <TouchableOpacity onPress={() => handleSelectedMinder(item)}>
                <View style = {styles.minderCard}>
                    <Image source= {item.image} style = {styles.minderImage}/>
                    <View style={styles.minderDetails}>
                    <Text style={styles.minderName}>{item.name}</Text>
                    <Text style={styles.minderPrice}>{item.price}</Text>
                    <Text style={styles.minderDescription}>{item.description}</Text>
                  </View>

            <TouchableOpacity onPress={() => toggleLike(item.id)}>
                <Ionicons name = {item.liked ? "heart" : "heart-outline"} size={24} color={item.liked ? "red" : "gray"}/>
            </TouchableOpacity>
                </View>
                </TouchableOpacity>
                )}
              />
        </View>

  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f8f8fa',
    },

    // backButton: {
    //     marginBottom: 10
    // },

    header: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom:100,
        top: 70,
        textAlign: 'center'
    },

    minderCard: {
        flexDirection: "row",
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 15,
        marginBottom: 10,
        elevation: 3
    },

    minderImage: {
        width: 80,
        height: 80,
        borderRadius: 50
    },

    minderDetails: {
        flex: 1,
        marginLeft: 10
    },

    minderName: {
        fontSize: 18,
        fontWeight: 'bold'
    },

    minderPrice: {
        fontSize: 16,
        color: '#A855F7'
    },

    minderDescription: {
        fontSize: 16,
        color: 'gray'
    },

    f_arrow:{
        top:30
    }
})