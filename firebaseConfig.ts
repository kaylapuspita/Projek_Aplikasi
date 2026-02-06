import { Platform } from 'react-native';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// @ts-ignore
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';


const firebaseConfig = {
  apiKey: "AIzaSyA4GPUOmrN3WGMO8vqoElJeo9Lj-7rsFlI",
  authDomain: "bahasakuapp-4da2d.firebaseapp.com",
  projectId: "bahasakuapp-4da2d",
  storageBucket: "bahasakuapp-4da2d.firebasestorage.app",
  messagingSenderId: "869776483833",
  appId: "1:869776483833:web:59143b70a165fc5d0a0928"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


let auth: any;

if (Platform.OS !== 'web') {
  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (e) {
    auth = getAuth(app);
  }
} else {
  auth = getAuth(app);
}

export { auth, db };
export default app;