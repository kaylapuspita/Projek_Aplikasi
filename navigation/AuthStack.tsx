import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Import semua screen
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import RegisterAgeScreen from '../screens/auth/RegisterAgeScreen';
import RegisterNameScreen from '../screens/auth/RegisterNameScreen';
import RegisterEmailScreen from '../screens/auth/RegisterEmailScreen';
import RegisterPasswordScreen from '../screens/auth/RegisterPasswordScreen';
import HomeScreen from '../screens/main/HomeScreen'; // Pastikan di-import
import LearningPageScreen from '../screens/learn/LearningPageScreen'; // Ini yang tadi kurang


export type AuthStackParamList = {
  Login: undefined;
  WelcomeRegister: undefined;
  RegisterAge: undefined;
  RegisterName: { age: string };
  RegisterEmail: { age: string; name: string };
  RegisterPassword: { age: string; name: string; email: string };
  Home: undefined; 
  LearningPage: { languageName: string };
  Quiz: { languageName: string };
};

const Stack = createStackNavigator<AuthStackParamList>();

const AuthStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="WelcomeRegister"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#FFFFFF' }
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="WelcomeRegister" component={RegisterScreen} />
      <Stack.Screen name="RegisterAge" component={RegisterAgeScreen} />
      <Stack.Screen name="RegisterName" component={RegisterNameScreen} />
      <Stack.Screen name="RegisterEmail" component={RegisterEmailScreen} />
      <Stack.Screen name="RegisterPassword" component={RegisterPasswordScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="LearningPage" component={LearningPageScreen} />
      

    </Stack.Navigator>
  );
};

export default AuthStack;