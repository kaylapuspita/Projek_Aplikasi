import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const LearningPage = ({ navigation, route }: any) => {
  const { languageName } = route.params || { languageName: 'Sundanese' };
  
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const handleLearnNow = () => {
    if (selectedModule === 'Introduction') {
      navigation.navigate('TestPage1', { languageName });

    } else if (selectedModule === 'Grammar') {

      
      navigation.navigate('TestPage2', { languageName }); 
    } else if (selectedModule === 'Vocabulary') {
      
     
      navigation.navigate('TestPage3', { languageName });
    } else {
      Alert.alert("Pilih Modul", "Silakan klik salah satu modul terlebih dahulu.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.navHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Ionicons name="chevron-back" size={24} color="#2D3748" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Learning Page</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="menu" size={24} color="#2D3748" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
       
        <View style={styles.illustrationContainer}>
          <Image 
            source={require('../../assets/sundanese_couple.png')} 
            style={styles.coupleImage} 
            resizeMode="contain" 
          />
          <Text style={styles.mainTitle}>Learn {languageName}</Text>
        </View>

       
        <View style={styles.moduleList}>
         
          <TouchableOpacity onPress={() => setSelectedModule('Introduction')}>
            <ModuleCard 
              title="Introduction" 
              subtitle="1 Hour 30 Minute"
              level="LEVEL 1" 
              color="#82C43C" 
              icon="people-outline" 
              progress={0.2} 
              count="9/50"
              isSelected={selectedModule === 'Introduction'} 
            />
          </TouchableOpacity>

          
          <TouchableOpacity onPress={() => setSelectedModule('Grammar')}>
            <ModuleCard 
              title="Grammar" 
              subtitle="1 Hour 45 Minute"
              level="LEVEL 2" 
              color="#F2994A" 
              icon="book-outline" 
              progress={0.15} 
              count="5/40"
              isSelected={selectedModule === 'Grammar'}
            />
          </TouchableOpacity>

         
          <TouchableOpacity onPress={() => setSelectedModule('Vocabulary')}>
            <ModuleCard 
              title="Vocabulary" 
              subtitle="1 Hour 2 Minute"
              level="LEVEL 3" 
              color="#FF5A5A" 
              icon="flame-outline" 
              progress={0.05} 
              count="2/50"
              isSelected={selectedModule === 'Vocabulary'}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

      
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[
            styles.btnStart, 
            { backgroundColor: selectedModule ? '#40BFFF' : '#CBD5E0' } 
          ]} 
          onPress={handleLearnNow}
        >
          <Text style={styles.btnText}>Learn Now</Text>
          <Ionicons name="arrow-forward-circle" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};


const ModuleCard = ({ title, subtitle, level, color, icon, progress, count, isSelected }: any) => (
  <View style={[
    styles.card, 
    isSelected && { borderColor: color, borderWidth: 2, backgroundColor: '#F7FAFC' } 
  ]}>
    <View style={[styles.badge, { backgroundColor: color }]}>
      <Ionicons name={icon} size={28} color="#FFF" />
      <Text style={styles.badgeText}>{level}</Text>
    </View>
    <View style={styles.cardInfo}>
      <View style={styles.cardHeaderRow}>
        <View>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardSubtitle}>{subtitle}</Text>
        </View>
        <Text style={styles.progressCountText}>{count}</Text>
      </View>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${progress * 100}%`, backgroundColor: color }]} />
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  navHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#A0AEC0' },
  iconBtn: { padding: 8, backgroundColor: '#FFF', borderRadius: 12, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
  illustrationContainer: { alignItems: 'center', marginTop: 10 },
  coupleImage: { width: width * 0.6, height: 180 },
  mainTitle: { fontSize: 28, fontWeight: 'bold', color: '#4A4A4A', marginTop: 10 },
  moduleList: { padding: 20 },
  card: { flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 20, marginBottom: 15, borderWidth: 1, borderColor: '#F0F0F0' },
  badge: { width: 65, height: 65, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: '#FFF', fontSize: 9, fontWeight: 'bold', marginTop: 2 },
  cardInfo: { flex: 1, marginLeft: 15, justifyContent: 'center' },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  cardSubtitle: { fontSize: 12, color: '#A0AEC0' },
  progressCountText: { fontSize: 12, color: '#A0AEC0' },
  barBg: { height: 6, backgroundColor: '#EDF2F7', borderRadius: 10, marginTop: 12 },
  barFill: { height: 6, borderRadius: 10 },
  footer: { position: 'absolute', bottom: 30, width: '100%', paddingHorizontal: 30 },
  btnStart: { height: 65, borderRadius: 35, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', elevation: 5 },
  btnText: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginRight: 10 }
});

export default LearningPage;