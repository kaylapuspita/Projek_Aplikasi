import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView, Dimensions, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const ALL_QUIZ_DATA: any = {
  Sundanese: [
    { id: 1, question: "What does the picture mean?", image: require('../../assets/nose_illustration.png'), options: ["Sampean", "Soca", "Cepil", "Pangambung"], correctAnswer: "Pangambung" },
    { id: 2, question: "What does the picture mean?", image: require('../../assets/eye_illustration.jpg'), options: ["Soca", "Suku", "Rambut", "Dada"], correctAnswer: "Soca" },
    { id: 3, question: "What does the picture mean?", image: require('../../assets/ear_illustration.jpg'), options: ["Lambe", "Panangan", "Cepil", "Angkeut"], correctAnswer: "Cepil" }
  ],
  Balinese: [
    { id: 1, question: "What does the picture mean?", image: require('../../assets/nose_illustration.png'), options: ["Irung", "Penyingakan", "Karna", "Cangkem"], correctAnswer: "Irung" },
    { id: 2, question: "What does the picture mean?", image: require('../../assets/eye_illustration.jpg'), options: ["Batis", "Penyingakan", "Irung", "Karna"], correctAnswer: "Penyingakan" },
    { id: 3, question: "What does the picture mean?", image: require('../../assets/ear_illustration.jpg'), options: ["Karna", "Rambut", "Layah", "Sikut"], correctAnswer: "Karna" }
  ],
  Aceh: [
    { id: 1, question: "What does the picture mean?", image: require('../../assets/nose_illustration.png'), options: ["Idong", "Mata", "Geulinyuang", "Babah"], correctAnswer: "Idong" },
    { id: 2, question: "What does the picture mean?", image: require('../../assets/eye_illustration.jpg'), options: ["Akee", "Mata", "Idong", "Ikue"], correctAnswer: "Mata" },
    { id: 3, question: "What does the picture mean?", image: require('../../assets/ear_illustration.jpg'), options: ["Geulinyuang", "Jaroe", "Gaki", "Abeuang"], correctAnswer: "Geulinyuang" }
  ]
};

const TestPage1Screen = ({ navigation, route }: any) => {
  const { languageName } = route.params || { languageName: 'Sundanese' };
  const QUIZ_DATA = ALL_QUIZ_DATA[languageName] || ALL_QUIZ_DATA['Sundanese'];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const currentQuiz = QUIZ_DATA[currentIndex];

  const handleCheckAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    const correct = answer === currentQuiz.correctAnswer;
    setIsCorrect(correct);
    if (correct) setScore(prev => prev + 1);
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      Alert.alert(
        "Kuis Selesai!",
        `Kamu menjawab ${score} dari ${QUIZ_DATA.length} soal dengan benar!`,
        [{ text: "SELESAIKAN", onPress: () => navigation.navigate('LearningPage', { languageName }) }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#2D3748" />
        </TouchableOpacity>
        <View style={styles.progressBarContainer}>
          {QUIZ_DATA.map((_: any, index: number) => (
            <View key={index} style={[styles.progressStep, index <= currentIndex ? styles.progressActive : styles.progressInactive]} />
          ))}
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.questionText}>{currentQuiz.question}</Text>
        <Image source={currentQuiz.image} style={styles.quizImage} resizeMode="contain" />
        <View style={styles.optionsGrid}>
          {currentQuiz.options.map((option: string) => (
            <TouchableOpacity 
              key={option}
              style={[styles.optionBtn, selectedAnswer === option && (option === currentQuiz.correctAnswer ? styles.correctBtn : styles.wrongBtn)]}
              onPress={() => !selectedAnswer && handleCheckAnswer(option)}
              disabled={selectedAnswer !== null}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {selectedAnswer && (
        <View style={[styles.resultPanel, isCorrect ? styles.panelSuccess : styles.panelFailed]}>
          <Text style={[styles.resultTitle, { color: isCorrect ? '#82C43C' : '#FF5A5A' }]}>
            {isCorrect ? "Amazing!" : "Ups.. that's wrong"}
          </Text>
          <Text style={styles.correctInfo}>Answer : <Text style={{fontWeight: 'bold'}}>{currentQuiz.correctAnswer}</Text></Text>
          <TouchableOpacity 
            style={[styles.nextBtn, { backgroundColor: isCorrect ? '#A0D94F' : '#FF5A5A' }]} 
            onPress={handleNext}
          >
            <Text style={styles.nextBtnText}>Next Question</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, marginBottom: 20 },
  backBtn: { padding: 10, backgroundColor: '#FFF', borderRadius: 15, elevation: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
  progressBarContainer: { flex: 1, flexDirection: 'row', marginLeft: 20 },
  progressStep: { flex: 1, height: 8, borderRadius: 10, marginHorizontal: 3 },
  progressActive: { backgroundColor: '#0095FF' },
  progressInactive: { backgroundColor: '#E2E8F0' },
  content: { flex: 1, alignItems: 'center', paddingHorizontal: 25 },
  questionText: { fontSize: 28, fontWeight: 'bold', color: '#000', textAlign: 'center', marginBottom: 20 },
  quizImage: { width: width * 0.5, height: width * 0.5, marginBottom: 40 },
  optionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', width: '100%' },
  optionBtn: { width: '48%', height: 60, backgroundColor: '#40BFFF', borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 3 },
  optionText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  correctBtn: { backgroundColor: '#A0D94F' },
  wrongBtn: { backgroundColor: '#FF5A5A' },
  resultPanel: { position: 'absolute', bottom: 30, left: 20, right: 20, padding: 20, borderRadius: 25, elevation: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  panelSuccess: { backgroundColor: '#F3FBE9' },
  panelFailed: { backgroundColor: '#FFEDED' },
  resultTitle: { fontSize: 22, fontWeight: 'bold' },
  correctInfo: { fontSize: 16, color: '#A0AEC0', marginVertical: 8 },
  nextBtn: { height: 55, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  nextBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});

export default TestPage1Screen;