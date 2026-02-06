// firebaseConfig.ts
import { Platform } from 'react-native';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
// NOTE: beberapa versi firebase tidak mengekspor getReactNativePersistence secara langsung dari 'firebase/auth'.
// Kita akan menggunakan ts-ignore untuk menghindari error compile pada mesin yang tidak punya export itu.
// @ts-ignore
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// TODO: Pastikan isi firebaseConfig sesuai project Anda
const firebaseConfig = {
  apiKey: "AIzaSyA4GPUOmrN3WGMO8vqoElJeo9Lj-7rsFlI",
  authDomain: "bahasakuapp-4da2d.firebaseapp.com",
  projectId: "bahasakuapp-4da2d",
  storageBucket: "bahasakuapp-4da2d.firebasestorage.app",
  messagingSenderId: "869776483833",
  appId: "1:869776483833:web:59143b70a165fc5d0a0928"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Firestore instance
const db = getFirestore(app);

// Initialize Auth with React Native persistence when possible.
// We explicitly type `auth` as `any` to avoid TypeScript "implicitly has type any" errors
// in places where auth is used across the codebase.
let auth: any;

if (Platform.OS !== 'web') {
  try {
    // initializeAuth may throw if already initialized (hot reload), so wrap in try/catch.
    // getReactNativePersistence might not exist on some firebase builds; the ts-ignore above avoids compile-time error.
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (e) {
    // Fallback to getAuth if initializeAuth isn't available or already initialized
    auth = getAuth(app);
  }
} else {
  // Web environment
  auth = getAuth(app);
}

export { auth, db };
export default app;