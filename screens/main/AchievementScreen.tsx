import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Dimensions,
  Platform
} from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const ACHIEVEMENTS = [
  {
    id: '1',
    title: 'Studious',
    description: 'You have completed this lesson 10 times.',
    stars: 3,
    color: '#90CAF9',
    icon: require('../../assets/piala.png'), 
  },
  {
    id: '2',
    title: 'Quickie',
    description: 'You have completed this quiz in less than 3 minutes, 10 times.',
    stars: 3,
    color: '#FFD54F',
    icon: require('../../assets/jam.png'),
  },
  {
    id: '3',
    title: 'Ambitious',
    description: 'You have achieved 15 milestones.',
    stars: 3,
    color: '#4DB6AC',
    icon: require('../../assets/piagam.png'),
  },
  {
    id: '4',
    title: 'Perfectionist',
    description: 'you have scored 100% on quizzes 20 times.',
    stars: 3,
    color: '#42A5F5',
    icon: require('../../assets/bintang.png'),
  }
];

const AchievementScreen = () => {

  // Fungsi render bintang kecil menggunakan Icon FontAwesome
  const renderStars = (count: number) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FontAwesome 
          key={i} 
          name="star" 
          size={16} 
          color={i <= count ? "#FFD700" : "rgba(255,255,255,0.4)"} 
          style={{ marginLeft: 3 }}
        />
      );
    }
    return stars;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Achievement</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="menu" size={28} color="#2D3748" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Total Achievement Section */}
        <View style={styles.totalCard}>
          <View style={styles.progressWrapper}>
             <View style={styles.circleBg}>
                <Text style={styles.progressPercent}>80 %</Text>
             </View>
          </View>
          
          <View style={styles.totalInfo}>
            <Text style={styles.totalTitle}>Total Achivements : 20</Text>
            <Text style={styles.totalSubtitle}>
              Great job, Kayla! Complete your achievements now
            </Text>
          </View>
        </View>

        {/* List Achievement Cards */}
        {ACHIEVEMENTS.map((item) => (
          <View key={item.id} style={[styles.card, { backgroundColor: item.color }]}>
            
            {/* Lingkaran Icon Utama (Tetap pakai gambar dari asset) */}
            <View style={styles.iconOuterCircle}>
               <View style={styles.iconInnerCircle}>
                  <Image source={item.icon} style={styles.mainIcon} resizeMode="contain" />
               </View>
            </View>
            
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                {/* Rating Bintang Kecil (Sekarang pakai Icon, bukan gambar) */}
                <View style={styles.starRow}>
                  {renderStars(item.stars)}
                </View>
              </View>
              <Text style={styles.cardDesc}>{item.description}</Text>
            </View>
          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: {
    paddingVertical: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1A202C' },
  menuButton: {
    position: 'absolute',
    right: 20,
    backgroundColor: '#FFF',
    padding: 8,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  scrollContent: { padding: 20 },
  
  totalCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#F1F5F9',
    marginBottom: 25,
    alignItems: 'center',
    elevation: 2,
  },
  progressWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: '#EDF2F7',
    borderLeftColor: '#48BB78',
    borderTopColor: '#48BB78',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20
  },
  circleBg: { alignItems: 'center' },
  progressPercent: { fontSize: 16, fontWeight: 'bold', color: '#2D3748' },
  totalInfo: { flex: 1 },
  totalTitle: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  totalSubtitle: { fontSize: 13, color: '#718096', marginTop: 4, lineHeight: 18 },

  card: {
    flexDirection: 'row',
    borderRadius: 25,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    height: 115,
  },
  iconOuterCircle: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconInnerCircle: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainIcon: { width: 30, height: 30 },
  cardContent: { flex: 1 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },
  starRow: { flexDirection: 'row' },
  cardDesc: { fontSize: 12, color: '#FFF', opacity: 0.9, marginTop: 6, lineHeight: 16 },
});

export default AchievementScreen;