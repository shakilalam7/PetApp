import { useState, useEffect } from "react"
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  TextInput, 
  ActivityIndicator,
  SafeAreaView,
  StatusBar
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "./ThemeContent"
import { getDatabase, ref, get } from "firebase/database"
import { useAuth } from "./AuthContext"

export default function FindUsers() {
  const navigation = useNavigation();
  const { isDarkmode } = useTheme();
  const { currentUser, userData } = useAuth();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  
  // Determine if current user is a minder or owner
  const userType = userData?.userType || "unknown";
  
  // Load all users and filter locally instead of using Firebase query
  useEffect(() => {
    if (!currentUser) return;
    
    const fetchUsers = async () => {
      setLoading(true);
      
      try {
        const database = getDatabase();
        const usersRef = ref(database, "users");
        
        // Get all users and filter locally
        const snapshot = await get(usersRef);
        if (snapshot.exists()) {
          const usersData = snapshot.val();
          
          // Filter users of the opposite type
          const targetType = userType === "Minder" ? "Owner" : "Minder";
          
          const usersList = Object.keys(usersData)
            .filter(uid => uid !== currentUser.uid) // Filter out current user
            .filter(uid => usersData[uid].userType === targetType) // Filter by user type
            .map(uid => ({
              id: uid,
              ...usersData[uid],
              displayName: usersData[uid].username || usersData[uid].displayName || "User"
            }));
          
          setUsers(usersList);
          setFilteredUsers(usersList);
        } else {
          setUsers([]);
          setFilteredUsers([]);
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUsers();
  }, [currentUser, userType]);
  
  // Filter users based on search query
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredUsers(users);
      return;
    }
    
    setSearching(true);
    
    const lowerCaseQuery = searchQuery.toLowerCase();
    const filtered = users.filter(user => 
      (user.displayName && user.displayName.toLowerCase().includes(lowerCaseQuery)) ||
      (user.email && user.email.toLowerCase().includes(lowerCaseQuery))
    );
    
    setFilteredUsers(filtered);
    setSearching(false);
  }, [searchQuery, users]);
  
  const startConversation = (user) => {
    navigation.navigate("Chat", {
      name: user.displayName,
      recipientId: user.id,
      avatar: user.profileImage ? { uri: user.profileImage } : require("../assets/image/placeholder-user.jpg")
    });
  };
  
  const renderUserItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.userItem, isDarkmode && styles.darkUserItem]}
      onPress={() => startConversation(item)}
    >
      <Image 
        source={item.profileImage ? { uri: item.profileImage } : require("../assets/image/placeholder-user.jpg")} 
        style={styles.avatar} 
      />
      
      <View style={styles.userInfo}>
        <Text style={[styles.userName, isDarkmode && styles.darkText]}>{item.displayName}</Text>
        <Text style={[styles.userType, isDarkmode && styles.darkSubtext]}>{item.userType}</Text>
      </View>
      
      <TouchableOpacity style={styles.messageButton} onPress={() => startConversation(item)}>
        <Ionicons name="chatbubble-outline" size={20} color={isDarkmode ? "#fff" : "#007AFF"} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
  
  return (
    <SafeAreaView style={[styles.safeArea, isDarkmode && styles.darkSafeArea]}>
      <StatusBar barStyle={isDarkmode ? "light-content" : "dark-content"} />
      <View style={[styles.container, isDarkmode && styles.darkContainer]}>
        <View style={[styles.header, isDarkmode && styles.darkHeader]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={isDarkmode ? "#fff" : "#000"} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, isDarkmode && styles.darkText]}>
            Find {userType === "Minder" ? "Pet Owners" : "Minders"}
          </Text>
          <View style={{ width: 24 }} />
        </View>
        
        <View style={[styles.searchContainer, isDarkmode && styles.darkSearchContainer]}>
          <Ionicons name="search" size={20} color={isDarkmode ? "#aaa" : "#666"} />
          <TextInput
            style={[styles.searchInput, isDarkmode && styles.darkText]}
            placeholder={`Search for ${userType === "Minder" ? "pet owners" : "minders"}...`}
            placeholderTextColor={isDarkmode ? "#aaa" : "#999"}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color={isDarkmode ? "#aaa" : "#666"} />
            </TouchableOpacity>
          )}
        </View>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={isDarkmode ? "#fff" : "#007AFF"} />
            <Text style={[styles.loadingText, isDarkmode && styles.darkText]}>
              Loading {userType === "Minder" ? "pet owners" : "minders"}...
            </Text>
          </View>
        ) : searching ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color={isDarkmode ? "#fff" : "#007AFF"} />
            <Text style={[styles.loadingText, isDarkmode && styles.darkText]}>Searching...</Text>
          </View>
        ) : filteredUsers.length > 0 ? (
          <FlatList
            data={filteredUsers}
            keyExtractor={(item) => item.id}
            renderItem={renderUserItem}
            contentContainerStyle={styles.listContainer}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={60} color={isDarkmode ? "#555" : "#ccc"} />
            <Text style={[styles.emptyText, isDarkmode && styles.darkText]}>No users found</Text>
            <Text style={[styles.emptySubtext, isDarkmode && styles.darkSubtext]}>
              {searchQuery.length > 0 
                ? "Try a different search term" 
                : `No ${userType === "Minder" ? "pet owners" : "minders"} available`}
            </Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  darkHeader: {
    borderBottomColor: '#333'
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold'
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
  listContainer: {
    padding: 8
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
    marginHorizontal: 8,
    marginBottom: 8,
    borderRadius: 10
  },
  darkUserItem: {
    borderBottomColor: '#333',
    backgroundColor: '#333'
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25
  },
  userInfo: {
    flex: 1,
    marginLeft: 12
  },
  userName: {
    fontWeight: 'bold',
    fontSize: 16
  },
  userType: {
    fontSize: 14,
    color: '#666',
    marginTop: 2
  },
  messageButton: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center'
  }
});