import * as React from 'react';
import { ThemeProvider } from './components/ThemeContent.js';
import { View, Text, SearchBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './components/LoginScreen';
import SignUpScreen from './components/SignUpScreen';
import Recoverpassword from './components/Recoverpassword';
import PetDetails from './components/PetDetails.js'
import MinderProfile from './components/MinderProfile';
import OwnerProfile from './components/OwnerProfile';
import EditProfile from './components/EditProfile';
import First_Page from './components/First_Page';
import MessagePage from './components/MessagePage'
import BookingScreen from './components/BookingScreen'
import AddPet from './components/AddPet'


const Stack = createNativeStackNavigator();

function App(){
  return (
    <ThemeProvider>
    <NavigationContainer>
      <Stack.Navigator initialRouteName = 'FirstPage' screenOptions={{headerShown:false}}>
      {/* <Stack.Navigator initialRouteName = 'Login' screenOptions={{headerShown:false}}> */}
        <Stack.Screen name = "FirstPage" component={First_Page}/>
        <Stack.Screen name = "Login" component = {LoginScreen}/>
        <Stack.Screen name = "SignUp" component = {SignUpScreen}/>
        <Stack.Screen name = "Recoverpassword" component = {Recoverpassword}/>
        <Stack.Screen name = "PetDetails" component={PetDetails}/>
        <Stack.Screen name = "MinderProfile" component={MinderProfile}/>
        <Stack.Screen name = "OwnerProfile" component={OwnerProfile}/>
        <Stack.Screen name = "EditProfile" component={EditProfile}/>
        <Stack.Screen name = "Chat" component={MessagePage}/>
        <Stack.Screen name = "BookingScreen" component={BookingScreen}/>
        <Stack.Screen name = "AddPet" component={AddPet}/>
      </Stack.Navigator>
    </NavigationContainer>
    </ThemeProvider>
  );
}
export default App;