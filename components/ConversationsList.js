import { useState, useEffect } from "react"
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import { getDatabase, ref, onValue } from "firebase/database"
import { useAuth } from "./AuthContext"
import { TextInput } from "react-native-gesture-handler"

export default function ConversationsList() {
  const navigation = useNavigation();
  const { isDarkmode } = useTheme();
  const { currentUser } = useAuth();
  
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  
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
      avatar: conversation.otherUserAvatar || require("../assets/image/placeholder-user.jpg")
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
    <View style={[styles.container, isDarkmode && styles.darkContainer]}>
      <View style={[styles.header, isDarkmode && styles.darkHeader]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={isDarkmode ? "white" : "black"} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>Messages</Text>
        <TouchableOpacity onPress={() => navigation.navigate("FindUsers")}>
          <Ionicons name="person-add" size={24} color={isDarkmode ? "white" : "black"} />
        </TouchableOpacity>
      </View>
      
      <View style={[styles.searchContainer, isDarkmode && styles.darkSearchContainer]}>
        <Ionicons name="search" size={20} color={isDarkmode ? "#aaa" : "gray"} />
        <TextInput
          style={[styles.searchInput, isDarkmode && styles.darkText]}
          placeholder="Search conversations..."
          placeholderTextColor={isDarkmode ? "#aaa" : "gray"}
          value={searchText}
          onChangeText={setSearchText}
        />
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
  );
}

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
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 50,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2F7',
  },
  darkHeader: {
    backgroundColor: '#121212',
    borderBottomColor: '#333'
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1E293B',
  },
  darkText: {
    color: 'white'
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    margin: 16,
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
    padding: 16
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2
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
    flex: 1
  },
  timeText: {
    fontSize: 12,
    color: '#888',
    marginLeft: 8
  },
  darkTimeText: {
    color: '#aaa'
  },
  lastMessage: {
    fontSize: 14,
    color: '#666'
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