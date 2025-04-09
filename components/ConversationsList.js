import { useState, useEffect, useRef } from "react"
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  ActivityIndicator, 
  Modal,
  Animated,
  Dimensions,
  SafeAreaView,
  StatusBar
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import { getDatabase, ref, onValue, push, set, update } from "firebase/database"
import { useAuth } from "./AuthContext"
import { TextInput } from "react-native-gesture-handler"

export default function ConversationsList() {
  const navigation = useNavigation();
  const { isDarkmode } = useTheme();
  const { currentUser, userData } = useAuth();
  
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  
  // Load conversations
  useEffect(() => {
    if (!currentUser) return;
    
    const database = getDatabase();
    const conversationsRef = ref(database, `users/${currentUser.uid}/conversations`);
    
    const unsubscribe = onValue(conversationsRef, (snapshot) => {
      if (snapshot.exists()) {
        const conversationsData = snapshot.val();
        const conversationsList = Object.keys(conversationsData).map(key => ({
          id: key,
          ...conversationsData[key],
          // Convert timestamp to Date object if it exists
          lastMessageTimestamp: conversationsData[key].lastMessageTimestamp 
            ? new Date(conversationsData[key].lastMessageTimestamp) 
            : new Date()
        }));
        
        // Sort conversations by timestamp (most recent first)
        conversationsList.sort((a, b) => b.lastMessageTimestamp - a.lastMessageTimestamp);
        
        setConversations(conversationsList);
      } else {
        setConversations([]);
      }
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [currentUser]);
  
  const navigateToChat = (conversation) => {
    navigation.navigate("Chat", {
      name: conversation.otherUserName,
      recipientId: conversation.otherUserId,
      // Use a default avatar if none is provided
      avatar: conversation.otherUserAvatar ? { uri: conversation.otherUserAvatar } : require("../assets/image/placeholder-user.jpg")
    });
  };
  
  // Filter conversations based on search text
  const filteredConversations = conversations.filter(conversation => 
    conversation.otherUserName.toLowerCase().includes(searchText.toLowerCase())
  );
  
  const renderConversationItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.conversationItem, isDarkmode && styles.darkConversationItem]}
      onPress={() => navigateToChat(item)}
    >
      <Image 
        source={item.otherUserAvatar ? { uri: item.otherUserAvatar } : require("../assets/image/placeholder-user.jpg")} 
        style={styles.avatar} 
      />
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={[styles.userName, isDarkmode && styles.darkText]} numberOfLines={1}>
            {item.otherUserName}
          </Text>
          <Text style={[styles.timeText, isDarkmode && styles.darkTimeText]}>
            {formatTime(item.lastMessageTimestamp)}
          </Text>
        </View>
        
        <Text style={[styles.lastMessage, isDarkmode && styles.darkLastMessage]} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      
      {item.unreadCount > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadBadgeText}>{item.unreadCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
  
  // Format timestamp to readable time
  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    
    const date = new Date(timestamp);
    const now = new Date();
    
    // If today, show time
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    // If this year, show month and day
    if (date.getFullYear() === now.getFullYear()) {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
    
    // Otherwise show date
    return date.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  return (
    <SafeAreaView style={[styles.safeArea, isDarkmode && styles.darkSafeArea]}>
      <StatusBar barStyle={isDarkmode ? "light-content" : "dark-content"} />
      <View style={[styles.container, isDarkmode && styles.darkContainer]}>
        <View style={[styles.header, isDarkmode && styles.darkHeader]}>
          <View style={styles.headerContent}>
            <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Message</Text>
            <TouchableOpacity onPress={() => navigation.navigate("FindUsers")}>
              <Ionicons name="create-outline" size={24} color={isDarkmode ? "white" : "black"} />
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={[styles.searchContainer, isDarkmode && styles.darkSearchContainer]}>
          <Ionicons name="search" size={20} color={isDarkmode ? "#aaa" : "gray"} />
          <TextInput
            style={[styles.searchInput, isDarkmode && styles.darkText]}
            placeholder="Search messages..."
            placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText("")}>
              <Ionicons name="close-circle" size={20} color={isDarkmode ? "#aaa" : "gray"} />
            </TouchableOpacity>
          )}
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={isDarkmode ? "#ffffff" : "#007AFF"} />
            <Text style={[styles.loadingText, isDarkmode && styles.darkText]}>Loading conversations...</Text>
          </View>
        ) : filteredConversations.length > 0 ? (
          <FlatList
            data={filteredConversations}
            keyExtractor={(item) => item.id}
            renderItem={renderConversationItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="chatbubble-ellipses-outline" size={60} color={isDarkmode ? "#555" : "#ccc"} />
            <Text style={[styles.emptyText, isDarkmode && styles.darkText]}>No conversations yet</Text>
            <Text style={[styles.emptySubtext, isDarkmode && styles.darkSubtext]}>
              Start a conversation by finding users
            </Text>
            
            <TouchableOpacity 
              style={styles.findUsersButton}
              onPress={() => navigation.navigate("FindUsers")}
            >
              <Text style={styles.findUsersButtonText}>Find Users</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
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
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  darkContainer: {
    backgroundColor: '#000'
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },
  darkHeader: {
    backgroundColor: '#000',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
  },
  darkText: {
    color: 'white'
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    marginHorizontal: 16,
    marginVertical: 10,
    padding: 10,
    borderRadius: 10
  },
  darkSearchContainer: {
    backgroundColor: '#333'
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16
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
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8
  },
  darkSubtext: {
    color: '#aaa'
  },
  findUsersButton: {
    backgroundColor: '#1E90FF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 20,
  },
  findUsersButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  listContainer: {
    padding: 8
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    marginHorizontal: 8
  },
  darkConversationItem: {
    backgroundColor: '#333'
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25
  },
  conversationContent: {
    flex: 1,
    marginLeft: 15
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4
  },
  userName: {
    fontWeight: 'bold',
    fontSize: 16,
    flex: 1,
    color: 'white'
  },
  timeText: {
    fontSize: 12,
    color: '#aaa',
    marginLeft: 8
  },
  darkTimeText: {
    color: '#aaa'
  },
  lastMessage: {
    fontSize: 14,
    color: '#aaa'
  },
  darkLastMessage: {
    color: '#aaa'
  },
  unreadBadge: {
    backgroundColor: '#FF3B30',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10
  },
  unreadBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  }
});