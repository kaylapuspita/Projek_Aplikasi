import React from 'react';
import { 
  View, Text, StyleSheet, Image, ScrollView, 
  TouchableOpacity, SafeAreaView, Dimensions 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      {/* Background Biru untuk Status Bar */}
      <SafeAreaView style={{ backgroundColor: '#0095FF' }} />
      
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        bounces={false} 
        style={{ flex: 1 }}
      >
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerTextContainer}>
              <Text style={styles.greetingText}>Hi, Kayla!</Text>
              <Text style={styles.subGreetingText}>
                What local language would you like to learn?
              </Text>
            </View>
            <Image 
              source={require('../../assets/home_illustration.png')} 
              style={styles.headerIllustration}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* CONTENT SECTION (KARTU PUTIH) */}
        <View style={styles.contentCard}>
          <View style={styles.handle} />
          
          <Text style={styles.sectionTitle}>Language Being Learned</Text>

          {/* LIST LANGUAGES */}
          <View style={styles.listContainer}>
            <LanguageItem 
              name="Sundanese" 
              progress={0.8} 
              percentage="80%" 
              image={require('../../assets/sunda_icon.png')} 
              onPress={() => navigation.navigate('LearningPage', { languageName: 'Sundanese' })}
            />
            <LanguageItem 
              name="Balinese" 
              progress={0.5} 
              percentage="50%" 
              image={require('../../assets/bali_icon.png')} 
              onPress={() => navigation.navigate('LearningPage', { languageName: 'Balinese' })}
            />
            <LanguageItem 
              name="Aceh" 
              progress={0.7} 
              percentage="70%" 
              image={require('../../assets/aceh_icon.png')} 
              onPress={() => navigation.navigate('LearningPage', { languageName: 'Aceh' })}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const LanguageItem = ({ name, progress, percentage, image, onPress }: any) => (
  <TouchableOpacity style={styles.listItem} onPress={onPress} activeOpacity={0.7}>
    <Image source={image} style={styles.listIcon} />
    <View style={styles.listInfo}>
      <Text style={styles.listName}>{name}</Text>
      <View style={styles.progressRow}>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.percentageText}>{percentage}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFF' // Diubah jadi putih agar Bottom Tab bersih
  },
  header: { 
    backgroundColor: '#0095FF', // Background biru hanya di header
    paddingBottom: 40,
    paddingTop: 10
  },
  headerContent: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 25 
  },
  headerTextContainer: { width: '60%' },
  greetingText: { fontSize: 28, fontWeight: 'bold', color: '#FFF' },
  subGreetingText: { fontSize: 16, color: '#FFF', marginTop: 10, lineHeight: 22 },
  headerIllustration: { width: 120, height: 120 },

  contentCard: { 
    flex: 1,
    backgroundColor: '#FFF', 
    borderTopLeftRadius: 40, 
    borderTopRightRadius: 40, 
    marginTop: -35, // Menarik kartu ke atas agar menimpa header biru
    paddingHorizontal: 20,
    paddingBottom: 20
  },
  handle: { 
    width: 40, height: 4, backgroundColor: '#E2E8F0', 
    borderRadius: 10, alignSelf: 'center', marginVertical: 15 
  },
  sectionTitle: { 
    fontSize: 18, fontWeight: 'bold', color: '#2D3748', 
    textAlign: 'center', marginBottom: 20 
  },
  listContainer: { paddingBottom: 20 },
  listItem: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', 
    padding: 15, borderRadius: 20, marginBottom: 15,
    borderWidth: 1, borderColor: '#EDF2F7',
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }
  },
  listIcon: { width: 50, height: 50, borderRadius: 25 },
  listInfo: { flex: 1, marginLeft: 15 },
  listName: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  progressRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  progressBarBg: { flex: 1, height: 8, backgroundColor: '#EDF2F7', borderRadius: 10 },
  progressBarFill: { height: 8, backgroundColor: '#38E54D', borderRadius: 10 },
  percentageText: { fontSize: 12, color: '#A0AEC0', marginLeft: 10 },
});

export default HomeScreen;