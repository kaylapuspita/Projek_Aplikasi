import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  Modal,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Platform
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { MainTabParamList } from '../../navigation/MainTabNavigator';
import { Colors, Spacing } from '../../utils/theme';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { auth } from '../../firebaseConfig';
import { getUserProfile, UserProfile } from '../../services/firestoreService';
import { logoutUser } from '../../services/authService';

const { width } = Dimensions.get('window');

type ProfileScreenNavigationProp = NativeStackNavigationProp<MainTabParamList & RootStackParamList, 'Profile'>;

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false);

  const fetchUserProfile = async () => {
    setLoading(true);
    if (auth.currentUser) {
      try {
        const profile = await getUserProfile(auth.currentUser.uid);
        setUserProfile(profile);
      } catch (error) {
        console.error('Error fetching user profile:', error);
        Alert.alert('Error', 'Failed to load user profile.');
        setUserProfile(null);
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
      setUserProfile(null);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchUserProfile();
    });
    return unsubscribe;
  }, [navigation]);

  const handleLogout = async () => {
    setShowLogoutModal(false);
    try {
      await logoutUser();
    } catch (error: any) {
      console.error('Logout failed:', error);
      Alert.alert('Logout Gagal', error.message);
    }
  };

  const totalLearningHours = userProfile?.languagesLearned?.reduce((sum, lang) => sum + (lang.progress / 100), 0) || 0;
  const totalLanguagesLearned = userProfile?.languagesLearned?.length || 0;
  const totalAchievements = userProfile?.achievements?.length || 0;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0095FF" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* --- HEADER DENGAN TOMBOL BACK YANG SUDAH BERFUNGSI --- */}
        <View style={styles.headerBackground}>
          <SafeAreaView style={styles.headerButtons}>
            <TouchableOpacity 
              style={styles.iconCircle} 
              onPress={() => navigation.goBack()} // Perbaikan: Sekarang sudah bisa kembali
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back" size={24} color="#2D3748" />
            </TouchableOpacity>
            
            <Text style={styles.headerTitleText}>My Profile</Text>

            <TouchableOpacity style={styles.iconCircle} activeOpacity={0.7}>
              <Ionicons name="menu" size={24} color="#2D3748" />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        {/* --- FOTO PROFIL (AVATAR_KAYLA.JPEG) --- */}
        <View style={styles.userInfoContainer}>
          <View style={styles.avatarWrapper}>
            <Image 
              source={require('../../assets/avatar_kayla.jpeg')} // Menggunakan image lokal sesuai request
              style={styles.avatarImage}
              resizeMode="cover"
            />
          </View>
          
          <View style={styles.nameRow}>
            <View>
              <Text style={styles.userNameText}>{userProfile?.name || "Kayla"}</Text>
              <Text style={styles.userStatusText}>Newbie</Text>
            </View>
            <TouchableOpacity style={styles.editBtn} onPress={() => Alert.alert('Edit Profile', 'Fitur edit profil segera hadir.')}>
              <MaterialCommunityIcons name="pencil-outline" size={22} color="#2D3748" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumberText}>{totalLearningHours.toFixed(0)}+ hours</Text>
            <Text style={styles.statLabelText}>Total Learn</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumberText}>{totalAchievements}</Text>
            <Text style={styles.statLabelText}>Achivements</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumberText}>{totalLanguagesLearned}</Text>
            <Text style={styles.statLabelText}>Language</Text>
          </View>
        </View>

        {/* Dashboard Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeaderTitle}>Dashboard</Text>
          
          <TouchableOpacity style={styles.menuItemRow} onPress={() => navigation.navigate('Settings')}>
            <View style={[styles.menuIconCircle, { backgroundColor: '#0095FF' }]}>
              <Ionicons name="settings-sharp" size={20} color="#FFF" />
            </View>
            <Text style={styles.menuItemLabel}>Settings</Text>
            <Ionicons name="chevron-forward" size={18} color="#A0AEC0" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItemRow} onPress={() => navigation.navigate('Achievement')}>
            <View style={[styles.menuIconCircle, { backgroundColor: '#FFC107' }]}>
              <FontAwesome5 name="trophy" size={16} color="#FFF" />
            </View>
            <Text style={styles.menuItemLabel}>Achievements</Text>
            <View style={styles.blueBadge}>
              <Text style={styles.badgeLabel}>2 New</Text>
              <Ionicons name="caret-forward" size={12} color="#FFF" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItemRow} onPress={() => navigation.navigate('Privacy')}>
            <View style={[styles.menuIconCircle, { backgroundColor: '#718096' }]}>
              <Ionicons name="lock-closed" size={18} color="#FFF" />
            </View>
            <Text style={styles.menuItemLabel}>Privacy</Text>
            <View style={styles.orangeBadge}>
              <Text style={styles.badgeLabel}>Action Needed</Text>
              <Ionicons name="caret-forward" size={12} color="#FFF" />
            </View>
          </TouchableOpacity>
        </View>

        {/* My Account Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeaderTitle}>My Account</Text>
          
          <TouchableOpacity style={styles.accountActionBtn} onPress={() => Alert.alert('Switch Account', 'Fitur ganti akun belum tersedia.')}>
            <Text style={styles.accountActionText}>Switch to Another Account</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.accountActionBtn} onPress={() => setShowLogoutModal(true)}>
            <Text style={[styles.accountActionText, { color: '#FF5A5A' }]}>Logout Account</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* Modal Logout */}
      <Modal animationType="fade" transparent={true} visible={showLogoutModal} onRequestClose={() => setShowLogoutModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Logout Account?</Text>
            <Text style={styles.modalMessage}>Are you sure want to logout this account?</Text>
            <TouchableOpacity style={styles.logoutConfirmButton} onPress={handleLogout}>
              <Text style={styles.logoutConfirmButtonText}>Logout</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.logoutCancelButton} onPress={() => setShowLogoutModal(false)}>
              <Text style={styles.logoutCancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// ... (Styles tetap sama seperti sebelumnya)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  headerBackground: {
    backgroundColor: '#0095FF',
    height: 180,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  headerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: Platform.OS === 'android' ? 40 : 10,
  },
  iconCircle: {
    width: 40,
    height: 40,
    backgroundColor: '#FFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  headerTitleText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  userInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    marginTop: -50,
  },
  avatarWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#FFF',
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
    elevation: 10,
  },
  avatarImage: { width: '100%', height: '100%' },
  nameRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 15,
    marginTop: 40,
  },
  userNameText: { fontSize: 22, fontWeight: 'bold', color: '#2D3748' },
  userStatusText: { fontSize: 14, color: '#A0AEC0' },
  editBtn: { padding: 5 },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 30,
    paddingHorizontal: 20,
  },
  statBox: { alignItems: 'center', flex: 1 },
  statNumberText: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  statLabelText: { fontSize: 12, color: '#A0AEC0', marginTop: 4 },
  statDivider: { width: 1, height: 30, backgroundColor: '#E2E8F0' },
  sectionCard: {
    marginHorizontal: 25,
    marginTop: 25,
    padding: 20,
    backgroundColor: '#FFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    elevation: 2,
  },
  sectionHeaderTitle: { fontSize: 14, color: '#A0AEC0', marginBottom: 15 },
  menuItemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  menuIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuItemLabel: { flex: 1, fontSize: 16, fontWeight: '500', color: '#2D3748' },
  blueBadge: {
    backgroundColor: '#5A8DFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15,
  },
  orangeBadge: {
    backgroundColor: '#FF7A51',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15,
  },
  badgeLabel: { color: '#FFF', fontSize: 11, fontWeight: 'bold', marginRight: 4 },
  accountActionBtn: { paddingVertical: 12 },
  accountActionText: { fontSize: 16, color: '#5A8DFF', fontWeight: '500' },
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  modalContent: { backgroundColor: '#FFF', borderRadius: 12, padding: 25, width: '80%', alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#2D3748', marginBottom: 10 },
  modalMessage: { fontSize: 15, color: '#718096', textAlign: 'center', marginBottom: 20 },
  logoutConfirmButton: { backgroundColor: '#FF5A5A', paddingVertical: 12, borderRadius: 8, width: '100%', alignItems: 'center', marginBottom: 10 },
  logoutConfirmButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  logoutCancelButton: { paddingVertical: 12, borderRadius: 8, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  logoutCancelButtonText: { color: '#2D3748', fontSize: 16, fontWeight: 'bold' },
});

export default ProfileScreen;