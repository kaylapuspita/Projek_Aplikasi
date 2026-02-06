import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions, 
  TextInput, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// DATA SOAL: 3 Soal per Bahasa
const TEST_DATA: any = {
  Sundanese: [
    { 
      id: 1, 
      audioText: "Punten, Nami abdi Asep", 
      question: "What's the meaning of this sentence?", 
      correctAnswer: "Excuse me, my name is Asep" 
    },
    { 
      id: 2, 
      audioText: "Abdi nuju neda", 
      question: "What's the meaning of this sentence?", 
      correctAnswer: "I am eating" 
    },
    { 
      id: 3, 
      audioText: "Kamana anjeun angkat?", 
      question: "What's the meaning of this sentence?", 
      correctAnswer: "Where are you going?" 
    },
  ],
  Balinese: [
    { 
      id: 1, 
      audioText: "Om Swastiastu, wastan titiang Putu", 
      question: "What's the meaning of this sentence?", 
      correctAnswer: "Hello, my name is Putu" 
    },
    { 
      id: 2, 
      audioText: "Tiang jagi madaaran", 
      question: "What's the meaning of this sentence?", 
      correctAnswer: "I want to eat" 
    },
    { 
      id: 3, 
      audioText: "Kija ragane jagi luas?", 
      question: "What's the meaning of this sentence?", 
      correctAnswer: "Where are you going?" 
    },
  ],
  Aceh: [
    { 
      id: 1, 
      audioText: "Peue haba? Nan lôn Aiman", 
      question: "What's the meaning of this sentence?", 
      correctAnswer: "How are you? My name is Aiman" 
    },
    { 
      id: 2, 
      audioText: "Lôn teungöh maugue", 
      question: "What's the meaning of this sentence??", 
      correctAnswer: "I am eating" 
    },
    { 
      id: 3, 
      audioText: "Ho keuneuk jak gata?", 
      question: "What's the meaning of this sentence?", 
      correctAnswer: "Where do you want to go?" 
    },
  ]
};

const TestPage2Screen = ({ navigation, route }: any) => {
  const { languageName } = route.params || { languageName: 'Sundanese' };
  const data = TEST_DATA[languageName] || TEST_DATA['Sundanese'];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);

  const currentSoal = data[currentIndex];

  const handleCheck = () => {
    if (userInput.trim() === '') return;
    
    const check = userInput.toLowerCase().trim() === currentSoal.correctAnswer.toLowerCase().trim();
    setIsCorrect(check);
    setIsAnswered(true);
    if (check) setScore(prev => prev + 1);
  };

  const handleNext = () => {
    if (currentIndex < data.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserInput('');
      setIsAnswered(false);
    } else {
      Alert.alert(
        "Kuis Selesai!", 
        `Modul Grammar Berhasil! Skor: ${isCorrect ? score : score}/${data.length}`, 
        [{ text: "SELESAIKAN", onPress: () => navigation.navigate('LearningPage', { languageName }) }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          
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

            <View style={styles.audioRow}>
              <TouchableOpacity style={styles.audioBtn}>
                <Ionicons name="volume-medium" size={30} color="#FFF" />
              </TouchableOpacity>
              <Text style={styles.audioText}>{currentSoal.audioText}</Text>
            </View>

            <View style={[styles.inputContainer, isAnswered && (isCorrect ? styles.inputSuccess : styles.inputFailed)]}>
              <TextInput
                style={styles.textInput}
                placeholder="Type your answer here..."
                value={userInput}
                onChangeText={setUserInput}
                editable={!isAnswered}
                multiline
              />
              {isAnswered && (
                <View style={styles.iconStatus}>
                  <Ionicons 
                    name={isCorrect ? "checkmark-circle" : "close-circle"} 
                    size={24} 
                    color={isCorrect ? "#82C43C" : "#FF5A5A"} 
                  />
                </View>
              )}
            </View>
          </View>

          <View style={styles.footer}>
            {!isAnswered ? (
              <TouchableOpacity 
                style={[styles.checkBtn, { backgroundColor: userInput ? '#0095FF' : '#E2E8F0' }]} 
                onPress={handleCheck}
                disabled={!userInput}
              >
                <Text style={styles.checkBtnText}>Check Answer</Text>
              </TouchableOpacity>
            ) : (
              <View style={[styles.feedbackPanel, isCorrect ? styles.panelSuccess : styles.panelFailed]}>
                <Text style={[styles.feedbackTitle, { color: isCorrect ? '#82C43C' : '#FF5A5A' }]}>
                  {isCorrect ? "That's right!" : "Ups.. That's not quite right"}
                </Text>
                <Text style={styles.answerLabel}>Answer :</Text>
                <Text style={[styles.answerText, { color: isCorrect ? '#82C43C' : '#FF5A5A' }]}>
                  {currentSoal.correctAnswer}
                </Text>
                <TouchableOpacity 
                  style={[styles.nextBtn, { backgroundColor: isCorrect ? '#A0D94F' : '#FF5A5A' }]} 
                  onPress={handleNext}
                >
                  <Text style={styles.nextBtnText}>
                    {currentIndex === data.length - 1 ? "Finish Quiz" : "Next Question"}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, marginBottom: 30 },
  backBtn: { padding: 10, backgroundColor: '#FFF', borderRadius: 15, elevation: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
  progressBarContainer: { flex: 1, flexDirection: 'row', marginLeft: 20 },
  progressStep: { flex: 1, height: 8, borderRadius: 10, marginHorizontal: 3 },
  progressActive: { backgroundColor: '#0095FF' },
  progressInactive: { backgroundColor: '#E2E8F0' },
  content: { paddingHorizontal: 25 },
  questionMain: { fontSize: 28, fontWeight: 'bold', color: '#000', marginBottom: 25, lineHeight: 36 },
  audioRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  audioBtn: { backgroundColor: '#40BFFF', padding: 12, borderRadius: 12, marginRight: 15 },
  audioText: { fontSize: 18, color: '#2D3748', fontWeight: '500' },
  inputContainer: { height: 160, borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 20, padding: 15, backgroundColor: '#FFF' },
  inputSuccess: { borderColor: '#82C43C', backgroundColor: '#F3FBE9' },
  inputFailed: { borderColor: '#FF5A5A', backgroundColor: '#FFEDED' },
  textInput: { fontSize: 18, color: '#2D3748', textAlignVertical: 'top' },
  iconStatus: { position: 'absolute', bottom: 15, right: 15 },
  footer: { marginTop: 'auto', padding: 25 },
  checkBtn: { height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
  checkBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  feedbackPanel: { padding: 20, borderRadius: 25, elevation: 5 },
  panelSuccess: { backgroundColor: '#F3FBE9' },
  panelFailed: { backgroundColor: '#FFEDED' },
  feedbackTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  answerLabel: { fontSize: 14, color: '#A0AEC0', marginBottom: 5 },
  answerText: { fontSize: 16, fontWeight: '600', marginBottom: 20 },
  nextBtn: { height: 55, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  nextBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});

export default TestPage2Screen;