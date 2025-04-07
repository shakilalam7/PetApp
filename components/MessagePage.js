import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, FlatList, Modal } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"

export default function MessagePage({route}) {
  const navigation = useNavigation();
  const {name, avatar} = route.params; // get minder's info
  const { isDarkmode } = useTheme();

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
      <View style={[styles.container, isDarkmode && styles.darkContainer]}>

          {/* header */}
      <View style={[styles.header, isDarkmode && styles.darkHeader]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View style={styles.f_arrow}>
            <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"}/>
          </View>
        </TouchableOpacity>

        <Image source={avatar} style={styles.avatar}/>
        <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>{name}</Text>
      </View>

      {/* message list */}
      <FlatList 
        data={message} 
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <View style={[
            styles.messageBubble, 
            item.sender === "me" 
              ? [styles.myMessage, isDarkmode && styles.darkMyMessage] 
              : [styles.otherMessage, isDarkmode && styles.darkOtherMessage]
          ]}>
            <Text style={[styles.messageText, isDarkmode && styles.darkText]}>
              {item.text}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.messageContainer} 
      />

      {/* Input fields */}
      <View style={[styles.inputContainer, isDarkmode && styles.darkInputContainer]}>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.plusButton}>
          <Ionicons name="add-outline" size={24} color={isDarkmode ? "white" : "black"}/>
        </TouchableOpacity>

        <TextInput 
          style={[styles.input, isDarkmode && styles.darkInput]} 
          placeholder="Type a message..."
          placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
          value={newMessage}
          onChangeText={setNewMessage}
        />

        <TouchableOpacity onPress={sendMessage} style={[styles.sendButton, isDarkmode && styles.darkSendButton]}>
          <Ionicons name="send" size={24} color={isDarkmode ? "white" : "black"}/>
        </TouchableOpacity>
      </View>

      {/* open camera, share location and images */}
      <Modal 
        visible={modalVisible}
        animationType="slide"
        transparent
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, isDarkmode && styles.darkModalContainer]}>
            <TouchableOpacity onPress={() => alert("Share Live Location")} style={styles.modalButton}>
              <Ionicons name="location-outline" size={24} color={isDarkmode ? "white" : "black"}/>
              <Text style={[styles.modalText, isDarkmode && styles.darkText]}>Share Live Location</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => alert("Open Camera")} style={styles.modalButton}>
              <Ionicons name="camera-outline" size={24} color={isDarkmode ? "white" : "black"}/>
              <Text style={[styles.modalText, isDarkmode && styles.darkText]}>Open Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => alert("Photos")} style={styles.modalButton}>
              <Ionicons name="images-outline" size={24} color={isDarkmode ? "white" : "black"}/>
              <Text style={[styles.modalText, isDarkmode && styles.darkText]}>Photos</Text>
            </TouchableOpacity>

            {/* Close modal */}
            <TouchableOpacity 
              style={[styles.closeModal, isDarkmode && styles.darkCloseModal]} 
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  darkContainer: {
    backgroundColor: '#121212'
  },
  header: {
    flexDirection: 'row',
    alignItems: "center",
    padding: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  darkHeader: {
    borderBottomColor: '#333'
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
    marginLeft: 10,
    top: 23
  },
  darkText: {
    color: 'white'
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
    backgroundColor: "#DCF8C6"
  },
  darkMyMessage: {
    backgroundColor: "#0B6623" // Darker green for dark mode
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#eee'
  },
  darkOtherMessage: {
    backgroundColor: '#333'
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
  darkInputContainer: {
    borderTopColor: '#333'
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 20
  },
  darkInput: {
    backgroundColor: '#333',
    color: 'white'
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
  darkSendButton: {
    backgroundColor: '#0055AA' // Darker blue for dark mode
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
  darkModalContainer: {
    backgroundColor: '#222'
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
    padding: 15,
    width: "100%",
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
  darkCloseModal: {
    borderColor: '#444'
  },
  closeText: {
    fontSize: 18,
    color: "white",
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 50,
    fontWeight: 'bold'
  }
})
