import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions, 
  ScrollView, 
  Image,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// DATA SOAL: 3 Soal per Bahasa
const TEST_DATA: any = {
  Sundanese: [
    {
      id: 1,
      sourceSentence: "Abdi ujang, nami anjeun saha?",
      question: "What's the meaning of this sentence?",
      correctOrder: ["I", "Am", "Ujang", "What's", "Your", "Name"],
      options: ["Am", "Ujang", "Your", "What's", "I", "We", "Name"]
    },
    {
      id: 2,
      sourceSentence: "Iraha anjeun angkat ka sakola?",
      question: "Translate this sentence:",
      correctOrder: ["When", "Do", "You", "Go", "To", "School"],
      options: ["Go", "When", "To", "School", "You", "Do", "Eat"]
    },
    {
      id: 3,
      sourceSentence: "Bapa nuju tuang di dapur",
      question: "Translate this sentence:",
      correctOrder: ["Father", "Is", "Eating", "In", "The", "Kitchen"],
      options: ["Kitchen", "Is", "Eating", "In", "Father", "The", "Sleep"]
    }
  ],
  Balinese: [
    {
      id: 1,
      sourceSentence: "Wastan titiang Putu, sira peséngan ragane?",
      question: "What's the meaning of this sentence?",
      correctOrder: ["My", "Name", "Is", "Putu", "Who", "Is", "Your", "Name"],
      options: ["Putu", "Name", "Your", "Who", "Is", "My", "He", "She"]
    },
    {
      id: 2,
      sourceSentence: "Tiang dot madaaran nasi sela",
      question: "Translate this sentence:",
      correctOrder: ["I", "Want", "To", "Eat", "Sweet", "Potato", "Rice"],
      options: ["Want", "Rice", "Eat", "Potato", "Sweet", "I", "Drink", "To"]
    },
    {
      id: 3,
      sourceSentence: "Malarapan antuk Om Swastiastu",
      question: "Translate this sentence:",
      correctOrder: ["Starting", "With", "Om", "Swastiastu"],
      options: ["Starting", "Om", "End", "With", "Swastiastu", "Hello"]
    }
  ],
  Aceh: [
    {
      id: 1,
      sourceSentence: "Nan lôn Aiman, pat neuduëk gata?",
      question: "What's the meaning of this sentence?",
      correctOrder: ["My", "Name", "Is", "Aiman", "Where", "Do", "You", "Live"],
      options: ["Is", "Aiman", "Where", "My", "Live", "You", "Do", "Name", "Eat"]
    },
    {
      id: 2,
      sourceSentence: "Lôn h'an lulöh lôn kalon nyan",
      question: "Translate this sentence:",
      correctOrder: ["I", "Cannot", "Bear", "To", "See", "That"],
      options: ["Bear", "I", "See", "That", "Cannot", "To", "Hear"]
    },
    {
      id: 3,
      sourceSentence: "Beumeuah lôn lakee bak gata",
      question: "Translate this sentence:",
      correctOrder: ["I", "Ask", "For", "Your", "Forgiveness"],
      options: ["Forgiveness", "I", "Ask", "Help", "For", "Your", "Give"]
    }
  ]
};

const TestPage3Screen = ({ navigation, route }: any) => {
  const { languageName } = route.params || { languageName: 'Sundanese' };
  const data = TEST_DATA[languageName] || TEST_DATA['Sundanese'];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentSoal = data[currentIndex];

  const toggleWord = (word: string) => {
    if (isAnswered) return;
    if (selectedWords.includes(word)) {
      setSelectedWords(selectedWords.filter(w => w !== word));
    } else {
      setSelectedWords([...selectedWords, word]);
    }
  };

  const handleCheck = () => {
    const check = JSON.stringify(selectedWords) === JSON.stringify(currentSoal.correctOrder);
    setIsCorrect(check);
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentIndex < data.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedWords([]);
      setIsAnswered(false);
    } else {
      Alert.alert(
        "Modul Selesai!", 
        "Selamat! Kamu telah menyelesaikan modul Vocabulary.", 
        [{ text: "SELESAIKAN", onPress: () => navigation.navigate('LearningPage', { languageName }) }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ paddingBottom: 160 }}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Ionicons name="chevron-back" size={24} color="#2D3748" />
            </TouchableOpacity>
            <View style={styles.progressBarContainer}>
              {data.map((_: any, index: number) => (
                <View 
                  key={index} 
                  style={[styles.progressStep, index <= currentIndex ? styles.progressActive : styles.progressInactive]} 
                />
              ))}
            </View>
          </View>

          <View style={styles.content}>
            <Text style={styles.questionMain}>{currentSoal.question}</Text>

            <View style={styles.sourceContainer}>
              <View style={styles.avatarContainer}>
                <Image 
                  source={require('../../assets/boy_avatar.png')} 
                  style={styles.avatarImage} 
                  resizeMode="contain" 
                />
              </View>
              <View style={styles.bubbleContainer}>
                <Text style={styles.sourceText}>{currentSoal.sourceSentence}</Text>
              </View>
            </View>

            <View style={styles.answerArea}>
              {currentSoal.correctOrder.map((_: string, idx: number) => (
                <View key={idx} style={styles.lineWrapper}>
                  <Text style={[styles.wordOnLine, isAnswered && (isCorrect ? styles.textSuccess : styles.textFailed)]}>
                    {selectedWords[idx] || ""}
                  </Text>
                  <View style={styles.underline} />
                </View>
              ))}
            </View>

            <View style={styles.optionsContainer}>
              {currentSoal.options.map((word: string, index: number) => {
                const isUsed = selectedWords.includes(word);
                return (
                  <TouchableOpacity
                    key={index}
                    style={[styles.wordBtn, isUsed && styles.wordBtnUsed]}
                    onPress={() => toggleWord(word)}
                    disabled={isAnswered}
                  >
                    <Text style={[styles.wordBtnText, isUsed && styles.wordBtnTextUsed]}>{word}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </View>

      <View style={styles.footerContainer}>
        {!isAnswered ? (
          <TouchableOpacity 
              style={[styles.checkBtn, { backgroundColor: selectedWords.length > 0 ? '#0095FF' : '#E2E8F0' }]} 
              onPress={handleCheck}
              disabled={selectedWords.length === 0}
          >
            <Text style={styles.checkBtnText}>Check Answer</Text>
          </TouchableOpacity>
        ) : (
          <View style={[styles.feedbackPanel, isCorrect ? styles.panelSuccess : styles.panelFailed]}>
            <Text style={[styles.feedbackTitle, { color: isCorrect ? '#82C43C' : '#FF5A5A' }]}>
              {isCorrect ? "That's Right!" : "Ups.. That's not quite right"}
            </Text>
            <TouchableOpacity 
              style={[styles.nextBtn, { backgroundColor: isCorrect ? '#82C43C' : '#FF5A5A' }]} 
              onPress={handleNext}
            >
              <Text style={styles.nextBtnText}>
                {currentIndex === data.length - 1 ? "Finish Module" : "Next Question"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  backBtn: { padding: 10, backgroundColor: '#FFF', borderRadius: 15, elevation: 5, shadowColor: '#000', shadowOpacity: 0.1 },
  progressBarContainer: { flex: 1, flexDirection: 'row', marginLeft: 20 },
  progressStep: { flex: 1, height: 8, borderRadius: 10, marginHorizontal: 3 },
  progressActive: { backgroundColor: '#0095FF' },
  progressInactive: { backgroundColor: '#E2E8F0' },
  content: { paddingHorizontal: 25 },
  questionMain: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  sourceContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  avatarContainer: { width: 70, height: 70 },
  avatarImage: { width: '100%', height: '100%' },
  bubbleContainer: { flex: 1, marginLeft: 15, padding: 15, borderRadius: 15, borderWidth: 1, borderColor: '#E2E8F0' },
  sourceText: { fontSize: 16 },
  answerArea: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginBottom: 30 },
  lineWrapper: { marginHorizontal: 5, marginBottom: 10, minWidth: 50, alignItems: 'center' },
  wordOnLine: { fontSize: 18, fontWeight: 'bold', color: '#0095FF' },
  underline: { height: 2, width: '100%', backgroundColor: '#CBD5E0' },
  optionsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  wordBtn: { paddingVertical: 10, paddingHorizontal: 15, backgroundColor: '#40BFFF', borderRadius: 12, margin: 5, elevation: 2 },
  wordBtnUsed: { backgroundColor: '#E2E8F0', elevation: 0 },
  wordBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  wordBtnTextUsed: { color: '#CBD5E0' },
  textSuccess: { color: '#82C43C' },
  textFailed: { color: '#FF5A5A' },
  footerContainer: { position: 'absolute', bottom: 0, width: '100%', padding: 20, backgroundColor: '#FFF' },
  checkBtn: { height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
  checkBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  feedbackPanel: { padding: 20, borderRadius: 25, width: '100%', elevation: 10, shadowColor: '#000', shadowOpacity: 0.1 },
  panelSuccess: { backgroundColor: '#F3FBE9' },
  panelFailed: { backgroundColor: '#FFEDED' },
  feedbackTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  nextBtn: { height: 55, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  nextBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 }
});

export default TestPage3Screen;