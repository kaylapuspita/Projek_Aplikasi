import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Switch, 
  Alert, 
  SafeAreaView, 
  StatusBar,
  Platform 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { Colors, Spacing } from '../../utils/theme';
import { Ionicons } from '@expo/vector-icons';

// Kita pakai any untuk navigation prop agar fleksibel pindah antar navigator
type SettingsScreenNavigationProp = NativeStackNavigationProp<any>;

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleDarkMode = () => setIsDarkMode((previousState) => !previousState);

  const handleLanguageSelection = (languageType: string) => {
    Alert.alert('Select Language', `Choose your ${languageType} language.`);
  };

  const handleOtherSetting = (settingName: string) => {
    Alert.alert('Setting', `${settingName} options will be shown here.`);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* HEADER SECTION - Back button fixed! */}
      <SafeAreaView style={styles.header}>
        <TouchableOpacity 
          onPress={() => {
            // Karena di AppNavigator namanya 'Main', kita pakai target 'Main'
            navigation.navigate('Main', { screen: 'Profile' });
          }} 
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={28} color={Colors.textPrimary} />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Settings</Text>
        
        <TouchableOpacity onPress={() => {}} style={styles.menuButton}>
          <Ionicons name="menu" size={28} color={Colors.textPrimary} />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Language Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeader}>Language</Text>
          <TouchableOpacity style={styles.settingItem} onPress={() => handleLanguageSelection('first')}>
            <Text style={styles.settingItemText}>First Language</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.darkGrey} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} onPress={() => handleLanguageSelection('second')}>
            <Text style={styles.settingItemText}>Second Language</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.darkGrey} />
          </TouchableOpacity>
        </View>

        {/* Other Settings Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeader}>Other Settings</Text>
          
          <View style={styles.settingItem}>
            <Text style={styles.settingItemText}>Dark Mode</Text>
            <Switch
              trackColor={{ false: Colors.lightGrey, true: Colors.primary }}
              thumbColor={isDarkMode ? Colors.white : "#f4f3f4"}
              ios_backgroundColor={Colors.lightGrey}
              onValueChange={toggleDarkMode}
              value={isDarkMode}
            />
          </View>

          <TouchableOpacity style={styles.settingItem} onPress={() => handleOtherSetting('Notification')}>
            <Text style={styles.settingItemText}>Notification</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.darkGrey} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem} onPress={() => handleOtherSetting('Text Size')}>
            <Text style={styles.settingItemText}>Text Size</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.darkGrey} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem} onPress={() => handleOtherSetting('Sound And Volume')}>
            <Text style={styles.settingItemText}>Sound And Volume</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.darkGrey} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem} onPress={() => Alert.alert('Privacy Policy', 'Show privacy policy content.')}>
            <Text style={styles.settingItemText}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.darkGrey} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.settingItem, { borderBottomWidth: 0 }]} onPress={() => Alert.alert('Terms and Condition', 'Show terms and condition content.')}>
            <Text style={styles.settingItemText}>Terms and Condition</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.darkGrey} />
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingTop: Platform.OS === 'android' ? 40 : 10, 
    paddingHorizontal: 20, 
    paddingBottom: 15, 
    backgroundColor: '#FFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#2D3748', 
    flex: 1, 
    textAlign: 'center' 
  },
  menuButton: {
    padding: 5,
  },
  scrollContent: { 
    paddingHorizontal: 20, 
    paddingVertical: 20 
  },
  sectionCard: { 
    backgroundColor: '#FFF', 
    borderRadius: 15, 
    padding: 15, 
    marginBottom: 20, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 1 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 3, 
    elevation: 3 
  },
  sectionHeader: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#A0AEC0', 
    marginBottom: 10, 
    paddingLeft: 5 
  },
  settingItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingVertical: 15, 
    paddingHorizontal: 5, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F1F5F9' 
  },
  settingItemText: { 
    fontSize: 16, 
    color: '#2D3748',
    fontWeight: '500'
  },
});

export default SettingsScreen;