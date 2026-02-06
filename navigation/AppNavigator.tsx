import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNavigator from './AuthStack';
import MainTabNavigator from './MainTabNavigator';
import SplashScreen from '../screens/SplashScreen';
import { auth } from '../firebaseConfig';
import { User, onAuthStateChanged } from 'firebase/auth'; // Tambahkan onAuthStateChanged
import LearningPageScreen from '../screens/learn/LearningPageScreen';
import TestPage1Screen from '../screens/learn/TestPage1Screen';
import TestPage2Screen from '../screens/learn/TestPage2Screen';
import TestPage3Screen from '../screens/learn/TestPage3Screen';
import SettingsScreen from '../screens/main/SettingsScreen';
import PrivacyScreen from '../screens/main/PrivacyScreen';
import LanguageDetailScreen from '../screens/main/LanguageDetailScreen';

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Main: undefined;
  LearningPage: { languageId: string; languageName: string };
  QuizScreen: { languageName: string }
  TestPage1: { languageId: string; lessonId: string };
  TestPage2: { languageId: string; lessonId: string };
  TestPage3: { languageId: string; lessonId: string };
  Settings: undefined;
  Privacy: undefined;
  LanguageDetail: { languageId: string; languageName: string };
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Penggunaan onAuthStateChanged yang lebih standar untuk Firebase v9+
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (initializing) setInitializing(false);
    });

    return unsubscribe; // Langsung return function untuk cleanup
  }, []); // Hapus dependency initializing agar tidak re-subscribe terus menerus

  // Logika render tetap aman
  if (initializing) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {/* screenOptions headerShown: false sudah benar menggunakan boolean asli */}
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <RootStack.Group>
            <RootStack.Screen name="Main" component={MainTabNavigator} />
            <RootStack.Screen name="LearningPage" component={LearningPageScreen} />
            <RootStack.Screen name="TestPage1" component={TestPage1Screen} />
            <RootStack.Screen name="TestPage2" component={TestPage2Screen} />
            <RootStack.Screen name="TestPage3" component={TestPage3Screen} />
            <RootStack.Screen name="Settings" component={SettingsScreen} />
            <RootStack.Screen name="Privacy" component={PrivacyScreen} />
            <RootStack.Screen name="LanguageDetail" component={LanguageDetailScreen} />
          </RootStack.Group>
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;