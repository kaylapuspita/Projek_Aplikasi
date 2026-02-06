import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { auth, db } from '../../firebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const RegisterPasswordScreen = ({ navigation, route }: any) => {
  const { age, name, email } = route.params;
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleStart = async () => {
    if (password.length < 6) return Alert.alert("Error", "Password minimal 6 karakter");
    
    setLoading(true);
    try {
      // 1. Buat User di Auth
      const res = await createUserWithEmailAndPassword(auth, email, password);
      
      // 2. Simpan Data ke Firestore
      await setDoc(doc(db, "users", res.user.uid), {
        name, age, email, 
        uid: res.user.uid,
        createdAt: new Date()
      });

      Alert.alert("Success", "Account Created!");
      // Navigasi ke Home (Pastikan nama screen Home ada di App kamu)
      // navigation.replace('MainApp'); 
    } catch (e: any) {
      Alert.alert("Register Error", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Set up your password</Text>
        <TextInput style={styles.input} placeholder="" secureTextEntry value={password} onChangeText={setPassword} />
        <Text style={styles.passStrength}>How strong your password : <Text style={{color: 'green'}}>Super Strong</Text></Text>
        <TouchableOpacity style={styles.btnFull} onPress={handleStart} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>Start</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Tambahkan gaya khusus password strength di styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', padding: 30 },
  inner: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1A3365', marginBottom: 30 },
  input: { width: '100%', height: 60, borderRadius: 30, borderWidth: 1.5, borderColor: '#0095FF', textAlign: 'center', fontSize: 20 },
  passStrength: { fontSize: 12, color: '#718096', marginTop: 10, marginBottom: 20 },
  btnFull: { backgroundColor: '#0095FF', width: '100%', height: 55, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 }
});

export default RegisterPasswordScreen;