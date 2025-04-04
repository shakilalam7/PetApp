import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, FlatList, Modal } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient";


const minders = [
    {id: "1", name: "Hanny Zoe", image: require('../assets/image/minder.png'), price: "£20/hr", description:"Love pets and has 4 years of experience",  liked: false, rating: 4.8, review: 12},
    {id: "2", name: "Zabby Joe", image: require('../assets/image/fish.jpg'), price: "£30/hr", description:"Love pets and has 4 years of experience",  liked: false, rating: 4.8, review: 12},
    {id: "3", name: "Love Voe", image: require('../assets/image/parrot.jpg'), price: "£35/hr", description:"Love pets and has 4 years of experience",  liked: false, rating: 4.8, review: 12},
    {id: "4", name: "Josh Joe", image: require('../assets/image/dog-removebg-preview.png'), price: "£40/hr", description:"Love pets and has 4 years of experience",  liked: false, rating: 4.8, review: 12},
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

    const renderMinderCard = ({ item }) => (
        <TouchableOpacity onPress={() => handleSelectedMinder(item)}
        activeOpacity={0.9}
    >
        <LinearGradient colors = {['#FFFFFF', '#F8FAFC']}
        style={styles.cardContainer} start = {{x: 0,y:0}} end = {{x: 1,y:1}}>

            <Image source={item.image} style = {styles.avartars}/>

            <View style ={styles.textContainer}>
                <View style ={styles.headerRow}>
                    <Text style ={styles.name}>{item.name}</Text>
                    <TouchableOpacity onPress={(e) => {
                        e.stopPropagation();
                        toggleLike(item.id);
                    }}

                    style ={styles.heartButton}>
                        <Ionicons name ={item.liked ? "heart" : "heart-outline"} size = {22} color={item.liked ? "#EF4444" : "#CBD5E0"}/>
                    </TouchableOpacity>
                </View>

                <View style ={styles.ratingContainer}>
                    <Ionicons name = "star" size={16} color = "#F59E0B"/>
                    <Text style = {styles.ratingText}>
                        {item.rating} ({item.review} reviews)
                    </Text>
                </View>
                <Text style={styles.price}>{item.price}</Text>
                <Text style={styles.description}>{item.description}</Text>

            <View style={styles.buttonsContainer}>
                <TouchableOpacity style={styles.reviewButton} onPress={(e) => {
                    e.stopPropagation();
                    navigation.navigate('ReadReviews', {minderId: item.id});
                }}>
                <Text style={styles.reviewButtonText}>View Reviews</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.addreviewButton} onPress={(e) => {
                    e.stopPropagation();
                    navigation.navigate('ReadReviews', {minderId: item.id});
                }}>
                <Text style={styles.reviewButtonText}>Add Reviews</Text>
            </TouchableOpacity>
            </View>
            </View>         
        </LinearGradient>
    </TouchableOpacity>
    );

  return (
        <View style={styles.container}>

        <View style= {styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}
                style = {styles.backButton}>
           

            <View style = {styles.f_arrow}><Ionicons name="arrow-back" size={24} color="black"/></View>
            </TouchableOpacity>
            <Text style = {styles.headerTitle}> Available Minders</Text>
        </View>
    
        <FlatList data = {minderData} 
            keyExtractor={(item) => item.id}
              renderItem={renderMinderCard}
              contentContainerStyle = {styles.listContent} showsVerticalScrollIndicator={false}/>
              </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f8fa',
    },

    backButton: {
        marginBottom: 16
    },

    header: {
        flexDirection: "row",
        alignItems: 'center',
        padding: 16,
        paddingTop: 50,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor:"#EDF2F7"
    },
    headerTitle:{
        fontSize: 20,
        fontWeight: '600',
        color: '#1E293B',
        left: 100
    },
    
    listContent:{
        padding: 16
    },

    cardContainer:{
        flexDirection: "row",
        alignItems: 'center',
        padding: 16,
        borderRadius: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    avartars:{
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 2,
        backgroundColor: '#E9D5FF',
    },

    textContainer:{
        flex: 1,
        marginLeft: 16
    },

    headerRow:{
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    name:{
        fontSize: 15,
        fontWeight: '600',
        color: '#1E293B'
    },
    heartButton:{
        padding: 8,
    },
    ratingContainer:{
        flexDirection: "row",
        alignItems: 'center',
        marginTop: 4,
    },

    ratingText:{
        marginLeft: 4,
        fontSize: 14,
        color: '#1E90FF'
    },
    price:{
        fontSize: 16,
        fontWeight: '600',
        color: '#1E90FF',
        marginTop: 8
    },
    description:{
        fontSize: 14,
        fontWeight: 'bold',
        color: '#64748B',
        marginTop: 4,
        lineHeight: 20
    },

    buttonsContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12
    },

    reviewButton:{
        backgroundColor: '#EDE9FE',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },

    reviewButtonText:{
        fontSize: 14,
        fontWeight: '500',
        color: '#7C3AED',
    },
    addreviewButton:{
        backgroundColor: '#EDE9FE',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 12,
        alignSelf: 'flex-start',
        marginTop: -1,
    },

    f_arrow:{
        top: 9
    }
})