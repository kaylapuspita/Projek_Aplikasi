import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  StatusBar,
  Platform
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const LANGUAGE_DATA_MAP: any = {
  "sundanese": {
    origin: "Origin from West Java & Banten",
    desc: "Sundanese (Basa Sunda) is an Austronesian language spoken by the Sundanese people. It is the second most spoken regional language in Indonesia."
  },
  "balinese": {
    origin: "Origin from Bali Island",
    desc: "Balinese (Basa Bali) is a Malayo-Polynesian language spoken by the people of Bali. It has a unique system of social levels."
  },
  "aceh": {
    origin: "Origin from Aceh, Sumatra",
    desc: "Acehnese (Bahsa Acèh) is a Chamic language spoken by the Acehnese people, primarily in the coastal regions of Aceh."
  },
  "minangkabau": {
    origin: "Origin from Padang, West Sumatra",
    desc: "Minangkabau (Baso Minang) is spoken by the Minangkabau people in West Sumatra and western Riau."
  },
  "javanese": {
    origin: "Origin from Central & East Java",
    desc: "Javanese (Basa Jawa) is the largest regional language in Indonesia, with a rich literary tradition."
  }
};

const LanguageDetailScreen = ({ navigation, route }: any) => {
  // 1. Ambil data
  const { languageName, image } = route.params || {};

  // 2. DEBUG: Cek di terminal apakah languageName muncul?
  console.log("Bahasa yang diterima:", languageName);

  // 3. Normalisasi (pakai trim untuk hapus spasi tak sengaja)
  const lookupKey = languageName ? languageName.toLowerCase().trim() : "sundanese";
  
  // 4. Ambil data dari Map
  const detail = LANGUAGE_DATA_MAP[lookupKey] || LANGUAGE_DATA_MAP["sundanese"];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        
        <View style={styles.headerContainer}>
          <Image source={image || require('../../assets/sunda.png')} style={styles.headerImage} />
          <View style={styles.darkOverlay} />
          
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color="#2D3748" />
          </TouchableOpacity>

          <View style={styles.textContainer}>
            <Text style={styles.mainTitle}>{languageName || "Sundanese"} Language</Text>
            <Text style={styles.subTitle}>{detail.origin}</Text>
            <View style={styles.dotRow}><View style={[styles.dot, styles.dotActive]} /><View style={styles.dot} /><View style={styles.dot} /></View>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Ionicons name="people-outline" size={26} color="#4A5568" />
            <Text style={styles.statNumber}>120</Text>
          </View>
          <View style={[styles.statBox, styles.statBoxCenter]}>
            <View style={styles.circleProgress}><Text style={styles.progressValue}>80%</Text></View>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
          <View style={styles.statBox}>
            <Ionicons name="heart-outline" size={26} color="#FF5A5A" />
            <Text style={styles.statLabel}>Fav</Text>
          </View>
          <View style={styles.statBox}>
            <MaterialCommunityIcons name="menu" size={26} color="#4A5568" />
            <Text style={styles.statLabel}>More</Text>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Description</Text>
          <Text style={styles.infoText}>{detail.desc}</Text>
        </View>

        <View style={styles.footer}>
            <TouchableOpacity style={styles.mainButton} onPress={() => navigation.navigate('LearningPage', { languageName })}>
                <Text style={styles.mainButtonText}>Learn Language</Text>
                <Ionicons name="caret-forward" size={20} color="#FFF" style={{ marginLeft: 8 }} />
            </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  headerContainer: { height: 380, width: '100%', position: 'relative' },
  headerImage: { width: '100%', height: '100%' },
  darkOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.25)' },
  backButton: { position: 'absolute', top: Platform.OS === 'ios' ? 60 : 45, left: 20, backgroundColor: '#FFF', padding: 10, borderRadius: 14, elevation: 10 },
  textContainer: { position: 'absolute', bottom: 40, left: 25 },
  mainTitle: { color: '#FFF', fontSize: 28, fontWeight: 'bold' },
  subTitle: { color: '#FFF', fontSize: 15, opacity: 0.9, marginTop: 5 },
  dotRow: { flexDirection: 'row', marginTop: 18, alignItems: 'center' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.4)', marginRight: 6 },
  dotActive: { backgroundColor: '#FFF', width: 16 },
  statsRow: { flexDirection: 'row', paddingVertical: 25, borderBottomWidth: 1.5, borderBottomColor: '#F7FAFC' },
  statBox: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  statBoxCenter: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#EDF2F7' },
  statNumber: { fontSize: 16, fontWeight: 'bold', color: '#2D3748', marginTop: 6 },
  statLabel: { fontSize: 14, color: '#718096', marginTop: 6 },
  circleProgress: { width: 44, height: 44, borderRadius: 22, borderWidth: 3.5, borderColor: '#82C43C', justifyContent: 'center', alignItems: 'center' },
  progressValue: { fontSize: 11, fontWeight: 'bold', color: '#2D3748' },
  infoSection: { padding: 25 },
  infoTitle: { fontSize: 24, fontWeight: 'bold', color: '#2D3748', marginBottom: 15 },
  infoText: { fontSize: 15, color: '#718096', lineHeight: 25, textAlign: 'justify' },
  footer: { paddingHorizontal: 25, paddingBottom: 50, marginTop: 10 },
  mainButton: { backgroundColor: '#0095FF', height: 65, borderRadius: 32, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', elevation: 8 },
  mainButtonText: { color: '#FFF', fontSize: 19, fontWeight: 'bold' },
});

export default LanguageDetailScreen;