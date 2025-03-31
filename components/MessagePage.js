import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, FlatList, Modal } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"


export default function MessagePage({route}) {
  const navigation = useNavigation();
  const {name, avatar} = route.params; // get minder's info

  const [message, setMessages] = useState([
    {id: "1", text: "Hello! How is pet doing?", sender: "other"},
    {id: "2", text: "Hello! Thanks for asking", sender: "me"},
    {id: "3", text: "Glad to hear", sender: "other"},
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (newMessage.trim() === "") return;
    setMessages((prevMessages) => [...prevMessages, 
      {id: Date.now().toString(), text: newMessage, sender: "me"},]);

    setNewMessage("");
  };

  return (
      <View style={styles.container}>


          {/* header */}

      <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
      <View style = {styles.f_arrow}><Ionicons name="arrow-back" size={24} color="black"/></View>
      </TouchableOpacity>

      <Image source={avatar} style= {styles.avatar}/>
      <Text style = {styles.headerTitle}>{name}</Text>
    </View>

  {/* message list */}

    <FlatList data = {message} keyExtractor={(item) => item.id}
          renderItem={({item}) => (
            <View style = {[styles.messageBubble, item.sender === "me" ? styles.myMessage : styles.otherMessage]}>
              <Text style={styles.messageText}>{item.text}</Text>
            </View>
            )}
        
          contentContainerStyle = {styles.messageContainer} 
          />


          {/* Input fields */}

        <View style={styles.inputContainer}>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.plusButton}>
              <Ionicons name = "add-outline" size={24} color="black"/>
            </TouchableOpacity>

          <TextInput style = {styles.input} placeholder="Type a message..."
          value={newMessage}
          onChangeText={setNewMessage}/>


          <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
            <Ionicons name = "send" size={24} color="black"/>
          </TouchableOpacity>
        </View>


        {/* open camera, share location and images */}

        <Modal visible={modalVisible}
            animationType="slide"
            transparent>
            <View style = {styles.modalOverlay}>
              <View style={styles.modalContainer}>
              <TouchableOpacity onPress={() => alert("Share Live Location")} style={styles.modalButton}>
                <Ionicons name = "location-outline" size={24} color="black"/>
                <Text style={styles.modalText}>Share Live Location</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => alert("Open Camera")} style={styles.modalButton}>
                <Ionicons name = "camera-outline" size={24} color="black"/>
                <Text style={styles.modalText}>Open Camera </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => alert("Photos")} style={styles.modalButton}>
                <Ionicons name = "images-outline" size={24} color="black"/>
                <Text style={styles.modalText}>Photos</Text>
            </TouchableOpacity>

            {/* Close modal */}
            <TouchableOpacity style={styles.closeModal} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeText}>Close</Text>
                </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
  );
};

const styles = StyleSheet.create({
  container:{
      flex: 1,
      backgroundColor: '#fff'
  },

  header: {
    flexDirection: 'row',
    alignItems: "center",
    padding: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 15,
    top: 23
  },

  headerTitle: {
    fontSize: 18, 
    fontWeight: 'bold',
    marginLeft:10,
    top: 23
  },

  messageContainer: {
    padding: 10
  },

  messageBubble: {
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    maxWidth: "70%"
  },

  myMessage: {
    alignSelf: "flex-end",
    backgroundColor:"#DCF8C6"
  },

  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor:'#eee'
  },
  messageText: {
    fontSize: 16,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    bottom: 30,
  },

  input: {
    flex: 1,
    fontSize: 16,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 20
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 15,
    padding: 10,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },

  f_arrow: {
    top: 25,
    right: 10
  },

  plusButton: {
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },

  // Modal styling

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end'
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center"
  },
  modalButton: {
    flexDirection: "row",
    alignItems: 'center',
    padding: 15,
    width: '100%'
  },

  modalText: {
    fontSize: 18,
    marginLeft: 10
  },

  closeModal: {
    padding:15,
    width: "100%",
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },

  closeText:{
    fontSize: 18,
    color: "white",
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 50,
    fontWeight: 'bold'
  }

})