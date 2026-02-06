import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, Image, 
  TextInput, KeyboardAvoidingView, Platform, ScrollView, 
  Alert, ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import * as AuthSession from 'expo-auth-session';
import { 
  signInWithEmailAndPassword, 
  GoogleAuthProvider, 
  signInWithCredential 
} from 'firebase/auth';
import { auth } from '../../firebaseConfig'; 

// Wajib agar browser bisa menutup otomatis setelah login
WebBrowser.maybeCompleteAuthSession();

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  console.log("ALAMAT SAYA:", AuthSession.makeRedirectUri());

  // --- CONFIG GOOGLE AUTH ---
 // --- CONFIG GOOGLE AUTH ---
  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: '869776483833-v7htbvjbfq89um73mopg8i2kl68cd3t7.apps.googleusercontent.com',
    androidClientId: '869776483833-v7htbvjbfq89um73mopg8i2kl68cd3t7.apps.googleusercontent.com',
    iosClientId: '869776483833-v7htbvjbfq89um73mopg8i2kl68cd3t7.apps.googleusercontent.com',
    
    // Gunakan URI yang sama persis dengan yang didaftarkan di Redirect URIs
    redirectUri: 'https://auth.expo.io/@anonymous/bahasaku-app',
  });

  // Listener untuk menangkap hasil login Google
  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);
      
      setLoading(true);
      signInWithCredential(auth, credential)
        .then(() => {
          console.log("Login Google Berhasil!");
        })
        .catch((error) => {
          Alert.alert("Google Login Error", error.message);
        })
        .finally(() => setLoading(false));
    }
  }, [response]);

  // Handle Login Manual
  const handleLogin = async () => {
    if (!email || !password) return Alert.alert('Oops!', 'Email & Password harus diisi.');
    
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      Alert.alert('Gagal Login', 'Email atau password salah.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
        
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#1A3365" />
        </TouchableOpacity>

        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/bahasaku_logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.brandName}>BahasaKu</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.label}>Input Your Email</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#A0AEC0"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <Text style={styles.label}>Input Your Password</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="••••••••••"
              placeholderTextColor="#A0AEC0"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons 
                name={showPassword ? "eye-off-outline" : "eye-outline"} 
                size={22} 
                color="#718096" 
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.loginButton} 
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.loginButtonText}>Login</Text>}
          </TouchableOpacity>

          <View style={styles.googleSection}>
            <Text style={styles.googleLabel}>Login With Google</Text>
            <TouchableOpacity 
              style={styles.googleButton}
              onPress={() => promptAsync()} 
              disabled={!request || loading}
            >
              <Image 
                source={require('../../assets/google-icon.png')} 
                style={styles.googleIcon} 
              />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.footer}
          onPress={() => navigation.navigate('WelcomeRegister')}
        >
          <Text style={styles.footerText}>
            Doesn't have account? <Text style={styles.registerBlue}>Register</Text>
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  scrollContainer: { flexGrow: 1, alignItems: 'center', paddingBottom: 40 },
  backButton: { alignSelf: 'flex-start', marginTop: 50, marginLeft: 20 },
  logoContainer: { alignItems: 'center', marginTop: 10, marginBottom: 30 },
  logo: { width: 100, height: 100 },
  brandName: { fontSize: 32, fontWeight: 'bold', color: '#2D3748', marginTop: 5 },
  formContainer: { width: '85%' },
  label: { color: '#0095FF', fontWeight: 'bold', fontSize: 14, marginBottom: 8, marginLeft: 15 },
  inputWrapper: {
    flexDirection: 'row',
    height: 55,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: '#0095FF',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  input: { flex: 1, height: '100%', color: '#2D3748', fontSize: 16 },
  loginButton: {
    backgroundColor: '#0095FF',
    height: 55,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  googleSection: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 30 },
  googleLabel: { color: '#2D3748', fontSize: 14, marginRight: 10, fontWeight: '500' },
  googleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  googleIcon: { width: 22, height: 22 },
  footer: { marginTop: 40 },
  footerText: { color: '#718096', fontSize: 14 },
  registerBlue: { color: '#0095FF', fontWeight: 'bold' }
});

export default LoginScreen;