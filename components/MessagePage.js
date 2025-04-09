import { useState, useEffect, useRef } from "react"
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  FlatList, 
  Modal, 
  ActivityIndicator, 
  Animated, 
  Dimensions,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import { getDatabase, ref, push, onValue, update, get } from "firebase/database"
import { useAuth } from "./AuthContext"

export default function MessagePage({ route }) {
  const navigation = useNavigation();
  const { isDarkmode } = useTheme();
  const { currentUser, userData } = useAuth();
  
  // Extract params
  const { 
    name, 
    avatar, 
    recipientId
  } = route.params;
  
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  
  const modalAnimation = useRef(new Animated.Value(0)).current;
  const { height } = Dimensions.get('window');
  const flatListRef = useRef(null);
  
  // Animate modal when visibility changes
  useEffect(() => {
    if (modalVisible) {
      Animated.spring(modalAnimation, {
        toValue: 1,
        useNativeDriver: true,
        tension: 65,
        friction: 10
      }).start();
    } else {
      Animated.timing(modalAnimation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true
      }).start();
    }
  }, [modalVisible]);
  
  // Get conversation ID
  const getConversationId = () => {
    // Sort IDs to ensure the same conversation ID regardless of who initiates
    const sortedIds = [currentUser.uid, recipientId].sort();
    return `${sortedIds[0]}_${sortedIds[1]}`;
  };
  
  // Load messages
  useEffect(() => {
    if (!currentUser || !recipientId) return;
    
    const conversationId = getConversationId();
    const database = getDatabase();
    const messagesRef = ref(database, `conversations/${conversationId}/messages`);
    
    // Listen for new messages
    const unsubscribe = onValue(messagesRef, (snapshot) => {
      if (snapshot.exists()) {
        const messagesData = snapshot.val();
        const messagesList = Object.keys(messagesData).map(key => ({
          id: key,
          ...messagesData[key],
          // Convert timestamp to Date object if it exists
          timestamp: messagesData[key].timestamp ? new Date(messagesData[key].timestamp) : new Date()
        }));
        
        // Sort messages by timestamp
        messagesList.sort((a, b) => a.timestamp - b.timestamp);
        
        setMessages(messagesList);
        
        // Mark messages as read
        updateReadStatus(conversationId);
      } else {
        setMessages([]);
      }
      setLoading(false);
    });
    
    // Cleanup listener on unmount
    return () => unsubscribe();
  }, [currentUser, recipientId]);
  
  // Update read status
  const updateReadStatus = (conversationId) => {
    const database = getDatabase();
    const conversationRef = ref(database, `users/${currentUser.uid}/conversations/${conversationId}`);
    
    update(conversationRef, {
      unreadCount: 0
    });
  };
  
  const sendMessage = () => {
    if (newMessage.trim() === "" || !currentUser || !recipientId) return;
    
    const conversationId = getConversationId();
    const database = getDatabase();
    const messagesRef = ref(database, `conversations/${conversationId}/messages`);
    
    // Create message object
    const messageData = {
      text: newMessage,
      senderId: currentUser.uid,
      senderName: userData?.username || currentUser.displayName || "User",
      recipientId: recipientId,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    // Push message to database
    push(messagesRef, messageData)
      .then(() => {
        console.log("Message sent successfully");
        
        // Update conversation metadata
        updateConversationMetadata(conversationId, messageData);
      })
      .catch(error => {
        console.error("Error sending message:", error);
      });
    
    setNewMessage("");
    
    // Scroll to bottom after sending
    setTimeout(() => {
      if (flatListRef.current) {
        flatListRef.current.scrollToEnd({ animated: true });
      }
    }, 100);
  };
  
  // Update metadata for conversations
  const updateConversationMetadata = (conversationId, messageData) => {
    const database = getDatabase();
    
    // Update sender's conversations list
    const senderConversationsRef = ref(
      database, 
      `users/${currentUser.uid}/conversations/${conversationId}`
    );
    
    // Update recipient's conversations list
    const recipientConversationsRef = ref(
      database, 
      `users/${recipientId}/conversations/${conversationId}`
    );
    
    const conversationData = {
      lastMessage: messageData.text,
      lastMessageTimestamp: messageData.timestamp,
      otherUserId: recipientId,
      otherUserName: name,
      unreadCount: 0 // Sender has read all messages
    };
    
    const recipientConversationData = {
      lastMessage: messageData.text,
      lastMessageTimestamp: messageData.timestamp,
      otherUserId: currentUser.uid,
      otherUserName: userData?.username || currentUser.displayName || "User",
      // Increment unread count for recipient
      unreadCount: 1 
    };
    
    // Update both users' conversation metadata
    update(senderConversationsRef, conversationData);
    update(recipientConversationsRef, recipientConversationData);
  };
  
  // Format timestamp to readable time
  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  // Modal animation styles
  const modalTranslateY = modalAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [height, 0]
  });
  
  return (
    <SafeAreaView style={[styles.safeArea, isDarkmode && styles.darkSafeArea]}>
      <StatusBar barStyle={isDarkmode ? "light-content" : "dark-content"} />
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView} 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <View style={[styles.container, isDarkmode && styles.darkContainer]}>
          {/* header */}
          <View style={[styles.header, isDarkmode && styles.darkHeader]}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"}/>
            </TouchableOpacity>

            <View style={styles.headerProfile}>
              <Image 
                source={typeof avatar === 'string' ? { uri: avatar } : avatar} 
                style={styles.avatar}
              />
              <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>{name}</Text>
            </View>
            
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.headerButton}>
                <Ionicons name="call-outline" size={22} color={isDarkmode ? "white" : "black"} />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.headerButton}>
                <Ionicons name="videocam-outline" size={22} color={isDarkmode ? "white" : "black"} />
              </TouchableOpacity>
            </View>
          </View>

          {/* message list */}
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={isDarkmode ? "#ffffff" : "#007AFF"} />
              <Text style={[styles.loadingText, isDarkmode && styles.darkText]}>Loading messages...</Text>
            </View>
          ) : (
            <FlatList 
              ref={flatListRef}
              data={messages} 
              keyExtractor={(item) => item.id}
              renderItem={({item}) => (
                <View style={[
                  styles.messageBubble, 
                  item.senderId === currentUser.uid 
                    ? [styles.myMessage, isDarkmode && styles.darkMyMessage] 
                    : [styles.otherMessage, isDarkmode && styles.darkOtherMessage]
                ]}>
                  <Text style={[
                    styles.messageText, 
                    item.senderId === currentUser.uid 
                      ? styles.myMessageText 
                      : [styles.otherMessageText, isDarkmode && styles.darkText]
                  ]}>
                    {item.text}
                  </Text>
                  <Text style={[
                    styles.messageTime, 
                    item.senderId === currentUser.uid 
                      ? styles.myMessageTime 
                      : [styles.otherMessageTime, isDarkmode && styles.darkMessageTime]
                  ]}>
                    {formatTime(item.timestamp)}
                  </Text>
                </View>
              )}
              contentContainerStyle={styles.messageContainer}
              onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
              onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
            />
          )}

          {/* Input fields */}
          <View style={[styles.inputContainer, isDarkmode && styles.darkInputContainer]}>
            <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.plusButton}>
              <Ionicons name="add-circle" size={28} color={isDarkmode ? "#4F8EF7" : "#007AFF"}/>
            </TouchableOpacity>

            <View style={[styles.inputWrapper, isDarkmode && styles.darkInputWrapper]}>
              <TextInput 
                style={[styles.input, isDarkmode && styles.darkInput]} 
                placeholder="Message"
                placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
                value={newMessage}
                onChangeText={setNewMessage}
                multiline
              />
              
              <TouchableOpacity style={styles.emojiButton}>
                <Ionicons name="happy-outline" size={24} color={isDarkmode ? "#aaa" : "#666"} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              onPress={sendMessage} 
              style={[
                styles.sendButton, 
                isDarkmode && styles.darkSendButton,
                !newMessage.trim() && styles.disabledSendButton
              ]}
              disabled={!newMessage.trim()}
            >
              <Ionicons name="send" size={20} color="white"/>
            </TouchableOpacity>
          </View>

          {/* Modern action sheet for camera, location, etc. */}
          <Modal 
            visible={modalVisible}
            animationType="none"
            transparent
            onRequestClose={() => setModalVisible(false)}
          >
            <TouchableOpacity 
              style={styles.modalOverlay} 
              activeOpacity={1}
              onPress={() => setModalVisible(false)}
            >
              <Animated.View 
                style={[
                  styles.modalContainer, 
                  isDarkmode && styles.darkModalContainer,
                  { transform: [{ translateY: modalTranslateY }] }
                ]}
              >
                <View style={styles.modalHeader}>
                  <View style={styles.modalHandleBar} />
                </View>
                
                <View style={styles.modalContent}>
                  <TouchableOpacity style={styles.modalButton} onPress={() => alert("Share Live Location")}>
                    <View style={[styles.iconCircle, { backgroundColor: '#4CD964' }]}>
                      <Ionicons name="location-outline" size={24} color="white" />
                    </View>
                    <Text style={[styles.modalButtonText, isDarkmode && styles.darkText]}>Share Live Location</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.modalButton} onPress={() => alert("Open Camera")}>
                    <View style={[styles.iconCircle, { backgroundColor: '#FF9500' }]}>
                      <Ionicons name="camera-outline" size={24} color="white" />
                    </View>
                    <Text style={[styles.modalButtonText, isDarkmode && styles.darkText]}>Open Camera</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.modalButton} onPress={() => alert("Photos")}>
                    <View style={[styles.iconCircle, { backgroundColor: '#007AFF' }]}>
                      <Ionicons name="images-outline" size={24} color="white" />
                    </View>
                    <Text style={[styles.modalButtonText, isDarkmode && styles.darkText]}>Photos</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={styles.modalButton} onPress={() => alert("Send Document")}>
                    <View style={[styles.iconCircle, { backgroundColor: '#FF3B30' }]}>
                      <Ionicons name="document-outline" size={24} color="white" />
                    </View>
                    <Text style={[styles.modalButtonText, isDarkmode && styles.darkText]}>Document</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={styles.modalButton} onPress={() => alert("Send Audio")}>
                    <View style={[styles.iconCircle, { backgroundColor: '#5856D6' }]}>
                      <Ionicons name="mic-outline" size={24} color="white" />
                    </View>
                    <Text style={[styles.modalButtonText, isDarkmode && styles.darkText]}>Audio</Text>
                  </TouchableOpacity>
                </View>

                {/* Close button */}
                <TouchableOpacity 
                  style={[styles.closeModal, isDarkmode && styles.darkCloseModal]} 
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.closeText}>Close</Text>
                </TouchableOpacity>
              </Animated.View>
            </TouchableOpacity>
          </Modal>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff'
  },
  darkSafeArea: {
    backgroundColor: '#000'
  },
  keyboardAvoidingView: {
    flex: 1
  },
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  darkContainer: {
    backgroundColor: '#000'
  },
  header: {
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  darkHeader: {
    borderBottomColor: '#333',
    backgroundColor: '#000'
  },
  backButton: {
    padding: 8,
  },
  headerProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 4
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  headerButton: {
    padding: 8,
    marginLeft: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 8
  },
  headerTitle: {
    fontSize: 16, 
    fontWeight: 'bold',
    marginRight: 4
  },
  darkText: {
    color: 'white'
  },
  messageContainer: {
    padding: 10,
    paddingBottom: 20
  },
  messageBubble: {
    padding: 12,
    borderRadius: 18,
    marginBottom: 10,
    maxWidth: "70%"
  },
  myMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#0084FF",
    borderTopRightRadius: 4
  },
  darkMyMessage: {
    backgroundColor: "#0B6623" // Darker green for dark mode
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#F0F0F0',
    borderTopLeftRadius: 4
  },
  darkOtherMessage: {
    backgroundColor: '#333'
  },
  messageText: {
    fontSize: 16,
  },
  myMessageText: {
    color: '#fff'
  },
  otherMessageText: {
    color: '#000'
  },
  messageTime: {
    fontSize: 11,
    alignSelf: 'flex-end',
    marginTop: 4
  },
  myMessageTime: {
    color: 'rgba(255, 255, 255, 0.7)'
  },
  otherMessageTime: {
    color: '#888'
  },
  darkMessageTime: {
    color: '#aaa'
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  darkInputContainer: {
    borderTopColor: '#333'
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 12,
    marginHorizontal: 8
  },
  darkInputWrapper: {
    backgroundColor: '#333'
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
    maxHeight: 100
  },
  darkInput: {
    color: 'white'
  },
  emojiButton: {
    padding: 4
  },
  sendButton: {
    backgroundColor: '#007AFF',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },
  darkSendButton: {
    backgroundColor: '#0055AA' // Darker blue for dark mode
  },
  disabledSendButton: {
    backgroundColor: '#B0C4DE',
    opacity: 0.7
  },
  plusButton: {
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
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden'
  },
  darkModalContainer: {
    backgroundColor: '#1C1C1E'
  },
  modalHeader: {
    alignItems: 'center',
    paddingVertical: 12
  },
  modalHandleBar: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#DCDCDC'
  },
  modalContent: {
    paddingHorizontal: 20,
    paddingBottom: 20
  },
  modalButton: {
    flexDirection: "row",
    alignItems: 'center',
    paddingVertical: 16
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16
  },
  modalButtonText: {
    fontSize: 17,
    fontWeight: '500'
  },
  closeModal: {
    borderTopWidth: 1,
    borderColor: '#eee',
    paddingVertical: 16,
    alignItems: 'center'
  },
  darkCloseModal: {
    borderColor: '#333'
  },
  closeText: {
    fontSize: 17,
    fontWeight: '600',
    color: "#007AFF"
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666'
  }
});