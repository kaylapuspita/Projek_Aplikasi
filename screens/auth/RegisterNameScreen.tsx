import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const RegisterNameScreen = ({ navigation, route }: any) => {
  const { age } = route.params;
  const [name, setName] = useState('');

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backIcon}><Ionicons name="chevron-back" size={30} color="#1A3365" /></TouchableOpacity>
      <View style={styles.inner}>
        <Text style={styles.title}>What is your name?</Text>
        <TextInput style={styles.input} placeholder="" value={name} onChangeText={setName} />
        <TouchableOpacity 
          style={[styles.btnFull, { opacity: name ? 1 : 0.5 }]} 
          onPress={() => name && navigation.navigate('RegisterEmail', { age, name })}
        >
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};



const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', padding: 30 },
  backIcon: { marginTop: 40 },
  inner: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1A3365', marginBottom: 30 },
  input: { width: '100%', height: 60, borderRadius: 30, borderWidth: 1.5, borderColor: '#0095FF', textAlign: 'center', fontSize: 20 },
  btnFull: { backgroundColor: '#0095FF', width: '100%', height: 55, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  skipBtn: { marginTop: 20, alignSelf: 'flex-end' },
  skipText: { color: '#0095FF', fontWeight: 'bold' }
});

export default RegisterNameScreen;