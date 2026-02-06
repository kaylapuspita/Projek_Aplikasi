import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import NetInfo from '@react-native-community/netinfo';

const { width } = Dimensions.get('window');

// Data Bahasa - Pastikan 'name' di sini sama dengan key di LanguageDetailScreen
const LANGUAGES = [
  { id: '1', name: 'Sundanese', image: require('../../assets/sunda.png'), category: '#Sunda' },
  { id: '2', name: 'Javanese', image: require('../../assets/java.png'), category: '#Javanese' },
  { id: '3', name: 'Minangkabau', image: require('../../assets/minang.png'), category: '#Minang' },
  { id: '4', name: 'Aceh', image: require('../../assets/aceh.png'), category: '#Aceh' },
  { id: '5', name: 'Balinese', image: require('../../assets/bali.png'), category: '#Bali' },
];

const PREVIOUS_COURSES = [
  { id: '1', name: 'Sundanese', type: 'Introduction', image: require('../../assets/sunda_small.png') },
  { id: '2', name: 'Balinese', type: 'Grammar', image: require('../../assets/bali_small.png') },
  { id: '3', name: 'Aceh', type: 'Pronunciation', image: require('../../assets/aceh_small.png') },
];

const SearchScreen = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isConnected, setIsConnected] = useState(true);
  const [activeCategory, setActiveCategory] = useState('#Sunda');

  // Monitor Koneksi Internet
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected ?? true);
    });
    return () => unsubscribe();
  }, []);

  // Filter pencarian
  const filteredLanguages = LANGUAGES.filter(lang =>
    lang.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // TAMPILAN JIKA TIDAK ADA KONEKSI
  if (!isConnected) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <View style={styles.errorContent}>
          <Image source={require('../../assets/no_internet.png')} style={styles.errorImage} />
          <Text style={styles.errorTitle}>Not Connected</Text>
          <Text style={styles.errorSubtitle}>Ups.. You are not connected to internet{"\n"}Try again</Text>
          <TouchableOpacity style={styles.tryAgainBtn} onPress={() => {}}>
            <Text style={styles.tryAgainText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Biru dengan Desain Awan */}
      <View style={styles.blueHeader}>
        <Image source={require('../../assets/clouds.png')} style={styles.cloudImage} />
        <Text style={styles.headerTitle}>Which Language</Text>
        <Text style={styles.headerSubtitle}>would you like to learn?</Text>
        
        {/* Search Bar */}
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search Language..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#A0AEC0"
          />
          <Ionicons name="search-outline" size={20} color="#A0AEC0" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Kategori Chips */}
        <View style={styles.categoryContainer}>
          <Text style={styles.sectionTitle}>Category:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
            {['#Sunda', '#Javanese', '#Bali', '#Aceh'].map((cat) => (
              <TouchableOpacity 
                key={cat} 
                style={[styles.categoryChip, activeCategory === cat && styles.activeChip]}
                onPress={() => setActiveCategory(cat)}
              >
                <Text style={styles.categoryText}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* List Bahasa Horizontal */}
        <View style={{ paddingHorizontal: 20 }}>
          {filteredLanguages.length > 0 ? (
            <FlatList
              data={filteredLanguages}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                    style={styles.langCard}
                    onPress={() => navigation.navigate('LanguageDetail', { 
                        languageName: item.name, // INI HARUS SAMA DENGAN DI DETAIL SCREEN
                        image: item.image 
                    })}
                >
                  <Image source={item.image} style={styles.langImage} />
                  <Text style={styles.langNameText}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          ) : (
            /* Tampilan Not Found */
            <View style={styles.notFoundContainer}>
              <Image source={require('../../assets/not_found.png')} style={styles.notFoundImage} />
              <Text style={styles.notFoundTitle}>Not Found</Text>
              <Text style={styles.notFoundSubtitle}>
                Sorry, the keyword you entered cannot be found, please check again or search with another keyword.
              </Text>
            </View>
          )}
        </View>

        {/* Previous Courses - Hanya muncul jika tidak sedang mencari */}
        {searchQuery === '' && (
          <View style={styles.previousSection}>
            <Text style={styles.sectionTitleBold}>Previous Language Courses</Text>
            {PREVIOUS_COURSES.map((course) => (
              <TouchableOpacity key={course.id} style={styles.courseItem}>
                <Image source={course.image} style={styles.courseIcon} />
                <View style={styles.courseInfo}>
                  <Text style={styles.courseName}>{course.name}</Text>
                  <Text style={styles.courseType}>{course.type}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#CBD5E0" />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  blueHeader: {
    backgroundColor: '#64B5F6',
    height: 200,
    paddingHorizontal: 25,
    paddingTop: 50,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    position: 'relative',
    marginBottom: 45,
  },
  cloudImage: { position: 'absolute', right: 0, top: 20, width: 150, height: 80, opacity: 0.8 },
  headerTitle: { color: '#FFF', fontSize: 28, fontWeight: 'bold' },
  headerSubtitle: { color: '#FFF', fontSize: 16, opacity: 0.9 },
  searchBox: {
    position: 'absolute',
    bottom: -28,
    left: 20,
    right: 20,
    backgroundColor: '#FFF',
    height: 56,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  searchInput: { flex: 1, fontSize: 16, color: '#2D3748' },
  categoryContainer: { flexDirection: 'row', alignItems: 'center', padding: 20, marginTop: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#2D3748', marginRight: 10 },
  chipScroll: { flexDirection: 'row' },
  categoryChip: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, backgroundColor: '#0095FF', marginRight: 8 },
  activeChip: { backgroundColor: '#0095FF' },
  categoryText: { color: '#FFF', fontWeight: 'bold' },
  langCard: { marginRight: 20, alignItems: 'center', width: 100 },
  langImage: { width: 90, height: 90, borderRadius: 20 },
  langNameText: { marginTop: 10, fontWeight: 'bold', color: '#2D3748' },
  previousSection: { padding: 20, marginTop: 20 },
  sectionTitleBold: { fontSize: 20, fontWeight: 'bold', color: '#2D3748', marginBottom: 15 },
  courseItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    padding: 15, 
    borderRadius: 20, 
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  courseIcon: { width: 45, height: 45, borderRadius: 10 },
  courseInfo: { flex: 1, marginLeft: 15 },
  courseName: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  courseType: { color: '#A0AEC0', fontSize: 14 },
  errorContainer: { flex: 1, backgroundColor: '#FFF' },
  errorContent: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  errorImage: { width: 200, height: 200, marginBottom: 20 },
  errorTitle: { fontSize: 24, fontWeight: 'bold', color: '#2D3748', marginBottom: 10 },
  errorSubtitle: { textAlign: 'center', color: '#718096', lineHeight: 22, marginBottom: 30 },
  tryAgainBtn: { backgroundColor: '#4299E1', width: '100%', paddingVertical: 15, borderRadius: 30, alignItems: 'center' },
  tryAgainText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  notFoundContainer: { alignItems: 'center', marginTop: 40 },
  notFoundImage: { width: 180, height: 180, marginBottom: 20 },
  notFoundTitle: { fontSize: 22, fontWeight: 'bold', color: '#2D3748', marginBottom: 10 },
  notFoundSubtitle: { textAlign: 'center', color: '#718096', paddingHorizontal: 20 },
});

export default SearchScreen;