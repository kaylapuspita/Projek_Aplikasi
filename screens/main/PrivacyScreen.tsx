import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Image,
  TextInput, SafeAreaView, StatusBar, Platform, ActivityIndicator, Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker'; // Import Image Picker

// Import Konfigurasi Firebase
import { auth, db } from '../../firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const PrivacyScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  
  // State
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('******');
  const [showPassword, setShowPassword] = useState(false);

  // 1. Ambil Data User
  const fetchUserData = async () => {
    try {
      const user = auth.currentUser;
      if (user) {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setName(data.name || '');
          setUsername(data.username || '');
          setEmail(user.email || '');
          // Jika ada URL foto di firestore, set ke state image
          if (data.profileImage) setImage(data.profileImage);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // 2. Fungsi Pilih Foto dari Galeri
  const pickImage = async () => {
    // Minta izin akses galeri
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Izin Ditolak', 'Maaf, kami butuh izin galeri untuk mengganti foto.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, // Biar bisa di-crop kotak
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // 3. Fungsi Simpan (Update Firestore)
  const handleSave = async () => {
    setUpdating(true);
    try {
      const user = auth.currentUser;
      if (user) {
        await updateDoc(doc(db, "users", user.uid), {
          name: name,
          username: username,
          profileImage: image, // Simpan URI foto (lokal/URL)
        });
        Alert.alert("Sukses", "Profil berhasil diperbarui!");
      }
    } catch (error) {
      Alert.alert("Error", "Gagal menyimpan.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <View style={styles.loadingCenter}><ActivityIndicator size="large" color="#0095FF" /></View>;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0095FF" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.headerBackground}>
          <SafeAreaView style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconCircle}>
              <Ionicons name="chevron-back" size={24} color="#2D3748" />
            </TouchableOpacity>
            <Text style={styles.headerTitleText}>Privacy</Text>
            <TouchableOpacity onPress={handleSave} disabled={updating}>
              {updating ? <ActivityIndicator color="#FFF" /> : <Text style={styles.saveText}>Save</Text>}
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        {/* Profile Pic Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <Image 
              source={image ? { uri: image } : require('../../assets/avatar_kayla.jpeg')} 
              style={styles.avatarImage} 
            />
            {/* Klik Pensil untuk Pilih Foto */}
            <TouchableOpacity style={styles.editPhotoBadge} onPress={pickImage}>
              <MaterialCommunityIcons name="pencil" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userNameText}>{name || 'User'}</Text>
          <Text style={styles.userStatusText}>Newbie</Text>
        </View>

        {/* Form Input (Sama seperti desain John Doe kamu) */}
        <View style={styles.formContainer}>
          <Text style={styles.inputLabel}>Name</Text>
          <View style={styles.inputWrapper}><TextInput style={styles.input} value={name} onChangeText={setName} /></View>

          <Text style={styles.inputLabel}>Username</Text>
          <View style={[styles.inputWrapper, { borderColor: '#48BB78' }]}>
            <TextInput style={styles.input} value={username} onChangeText={setUsername} />
            <Ionicons name="eye-outline" size={20} color="#718096" />
          </View>

          <Text style={styles.inputLabel}>Email</Text>
          <View style={[styles.inputWrapper, { backgroundColor: '#F7FAFC' }]}><TextInput style={styles.input} value={email} editable={false} /></View>

          <Text style={styles.inputLabel}>Password</Text>
          <View style={[styles.inputWrapper, { borderColor: '#F56565' }]}>
            <TextInput style={styles.input} value={password} secureTextEntry={!showPassword} />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}><Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#718096" /></TouchableOpacity>
          </View>
          <Text style={styles.errorText}>Wrong Password!</Text>

          {/* Footer Info */}
          <View style={styles.footerInfoRow}>
            <View style={styles.ageBox}>
              <Text style={styles.footerLabel}>Age</Text>
              <Text style={styles.footerValue}>21</Text>
              <View style={styles.lineDivider} />
            </View>
            <Text style={styles.footerLabel}>Joined From <Text style={{fontWeight:'bold', color:'#2D3748'}}>5 Jan 2022</Text></Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  loadingCenter: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  headerBackground: { backgroundColor: '#0095FF', height: 180, borderBottomLeftRadius: 50, borderBottomRightRadius: 50 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: Platform.OS === 'android' ? 40 : 10 },
  iconCircle: { width: 40, height: 40, backgroundColor: '#FFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  headerTitleText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  saveText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  profileSection: { alignItems: 'center', marginTop: -60 },
  avatarWrapper: { width: 110, height: 110, borderRadius: 55, borderWidth: 4, borderColor: '#FFF', elevation: 10, backgroundColor: '#E2E8F0' },
  avatarImage: { width: '100%', height: '100%', borderRadius: 55 },
  editPhotoBadge: { position: 'absolute', bottom: 5, right: 5, backgroundColor: '#5A8DFF', width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFF' },
  userNameText: { fontSize: 20, fontWeight: 'bold', color: '#2D3748', marginTop: 10 },
  userStatusText: { fontSize: 14, color: '#A0AEC0' },
  formContainer: { paddingHorizontal: 30, marginTop: 20 },
  inputLabel: { fontSize: 16, fontWeight: 'bold', color: '#2D3748', marginBottom: 8, marginTop: 15 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 25, paddingHorizontal: 20, height: 50 },
  input: { flex: 1, fontSize: 15, color: '#4A5568' },
  errorText: { color: '#F56565', fontSize: 12, marginTop: 5, marginLeft: 10 },
  footerInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 30 },
  ageBox: { width: 80 },
  footerLabel: { fontSize: 12, color: '#A0AEC0' },
  footerValue: { fontSize: 16, fontWeight: 'bold', color: '#2D3748', marginTop: 2 },
  lineDivider: { height: 1, backgroundColor: '#E2E8F0', marginTop: 5 },
});

export default PrivacyScreen;