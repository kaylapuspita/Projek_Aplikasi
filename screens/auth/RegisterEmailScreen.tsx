import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const RegisterEmailScreen = ({ navigation, route }: any) => {
  // PERBAIKAN: Tambahkan "|| {}" agar tidak undefined
  const { age, name } = route.params || {}; 
  const [email, setEmail] = useState('');

  const handleNext = () => {
    if (email) {
      navigation.navigate('RegisterPassword', { age, name, email });
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="chevron-back" size={30} color="#1A3365" />
      </TouchableOpacity>

      <View style={styles.content}>
        {/* Tampilkan nama secara dinamis */}
        <Text style={styles.title}>What is your email, {name || 'User'}?</Text>

        <TextInput
          style={styles.input}
          placeholder="Your@gmail.com"
          placeholderTextColor="#A0AEC0"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity 
          style={[styles.nextButton, { opacity: email ? 1 : 0.6 }]} 
          onPress={handleNext}
          disabled={!email}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  backButton: { marginLeft: 20, marginTop: 20 },
  content: { flex: 1, paddingHorizontal: 30, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1A3365', marginBottom: 40, textAlign: 'center' },
  input: { width: '100%', height: 60, borderRadius: 30, borderWidth: 1.5, borderColor: '#0095FF', paddingHorizontal: 25, fontSize: 18, color: '#2D3748', marginBottom: 30 },
  nextButton: { backgroundColor: '#0095FF', width: '100%', height: 55, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
  nextButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});

export default RegisterEmailScreen;