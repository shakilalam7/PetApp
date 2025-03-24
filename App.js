import * as React from 'react';
import { ThemeProvider } from './components/ThemeContent.js';
import { View, Text, SearchBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './components/LoginScreen';
import SignUpScreen from './components/SignUpScreen';
import Recoverpassword from './components/Recoverpassword';
import ChooseAccount from './components/ChooseAccount';
import MinderProfile from './components/MinderProfile';
import OwnerProfile from './components/OwnerProfile';
import UserProfile from './components/UserProfile';
import First_Page from './components/First_Page';
import MessagePage from './components/MessagePage'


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
        <Stack.Screen name = "ChooseAccount" component={ChooseAccount}/>
        <Stack.Screen name = "MinderProfile" component={MinderProfile}/>
        <Stack.Screen name = "OwnerProfile" component={OwnerProfile}/>
        <Stack.Screen name = "UserProfile" component={UserProfile}/>
        <Stack.Screen name = "Chat" component={MessagePage}/>
      </Stack.Navigator>
    </NavigationContainer>
    </ThemeProvider>
  );
}
export default App;