import { ThemeProvider } from "./components/ThemeContent.js"
import { LogBox } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import LoginScreen from "./components/LoginScreen"
import SignUpScreen from "./components/SignUpScreen"
import Recoverpassword from "./components/Recoverpassword"
import ChooseAccount from "./components/ChooseAccount"
import MinderProfile from "./components/MinderProfile"
import OwnerProfile from "./components/OwnerProfile"
import EditProfile from "./components/EditProfile"
import First_Page from "./components/First_Page"
import MessagePage from "./components/MessagePage"
import { AuthProvider } from "./components/AuthContext"
import { withProtectedRoute } from "./components/protected-route"
import AddPet from "./components/AddPet"
import PetDetails from "./components/PetDetails"
import BookingScreen from "./components/BookingScreen"
import AvailableMinders from "./components/AvailableMinders"
import BookingApprovalScreen from "./components/BookingApprovalScreen.js"
import MindersEditPage from "./components/MindersEditPage.js"
import ViewPayment from "./components/ViewPayment.js"
import ReadReviews from "./components/ReadReviews.js"
import RateReviewScreen from "./components/RateReviewScreen.js"
import EmergencyService from "./components/EmergencyService.js"
import SettingsScreens from "./components/SettingsScreens.js"
import ConversationsList from './components/ConversationsList' // Add this import
import FindUsers from './components/FindUsers' // Add this import
import Message from './components/Message' // Add this import

// Ignore specific warnings
LogBox.ignoreLogs([
  "AsyncStorage has been extracted from react-native",
  "ViewPropTypes will be removed from React Native",
])

const ProtectedOwnerProfile = withProtectedRoute(OwnerProfile, "Owner")
const ProtectedMinderProfile = withProtectedRoute(MinderProfile, "Minder")
const ProtectedEditProfile = withProtectedRoute(EditProfile)
const ProtectedChooseAccount = withProtectedRoute(ChooseAccount)
const ProtectedMessagePage = withProtectedRoute(MessagePage)

const Stack = createNativeStackNavigator()

function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <ThemeProvider>
          <NavigationContainer>
            <Stack.Navigator
              initialRouteName="FirstPage"
              screenOptions={{
                headerShown: false,
              }}
            >
              <Stack.Screen name="FirstPage" component={First_Page} />
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="SignUp" component={SignUpScreen} />
              <Stack.Screen name="Recoverpassword" component={Recoverpassword} />
              <Stack.Screen name="ChooseAccount" component={ProtectedChooseAccount} />
              <Stack.Screen name="MinderProfile" component={ProtectedMinderProfile} />
              <Stack.Screen name="OwnerProfile" component={ProtectedOwnerProfile} />
              <Stack.Screen name="EditProfile" component={ProtectedEditProfile} />
              <Stack.Screen name="Chat" component={ProtectedMessagePage} />
              <Stack.Screen name="AddPet" component={AddPet} />
              <Stack.Screen name="PetDetails" component={PetDetails} />
              <Stack.Screen name="BookingScreen" component={BookingScreen} />
              <Stack.Screen name="AvailableMinders" component={AvailableMinders} />
              <Stack.Screen name="BookingApprovalScreen" component={BookingApprovalScreen} />
              <Stack.Screen name="MindersEditPage" component={MindersEditPage} />
              <Stack.Screen name="ViewPayment" component={ViewPayment} />
              <Stack.Screen name="ReadReviews" component={ReadReviews} />
              <Stack.Screen name="RateReviewScreen" component={RateReviewScreen} />
              <Stack.Screen name="EmergencyService" component={EmergencyService} />
              <Stack.Screen name="SettingsScreens" component={SettingsScreens} />
              <Stack.Screen name="Message" component={Message} />
              <Stack.Screen name="Conversations" component={ConversationsList} />
              <Stack.Screen name="FindUsers" component={FindUsers} />
            </Stack.Navigator>
          </NavigationContainer>
        </ThemeProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  )
}

export default App