// services/firestoreService.ts
import { db } from '../firebaseConfig';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  arrayUnion,
  query,
  where,
  Timestamp,
} from 'firebase/firestore';

// --- Interfaces (Struktur Data) ---
export interface UserProfile {
  name: string;
  email: string;
  age: number;
  createdAt: Timestamp;
  profilePic?: string;
  languagesLearned?: {
    languageId: string;
    languageName: string;
    progress: number;
    level: number;
    lastAccessed: Timestamp;
  }[];
  achievements?: string[];
}

export interface Language {
  id: string;
  name: string;
  description: string;
  origin: string;
  image: string;
  levels: { title: string; duration: string; totalItems: number }[];
  activeParticipants: number;
  categories: string[];
}

export interface QuizItem {
  id: string;
  level: number;
  type: string;
  question: string;
  imageUrl?: string;
  audioUrl?: string;
  sentence?: string[] | string;
  choices?: any[];
  correctAnswer?: any;
  totalItems?: number;
}

// This is the Question shape expected by many screens
export interface Question {
  id: string;
  type: 'multiple-choice' | 'text-input' | 'drag-and-drop';
  question: string;
  image?: string;
  audio?: string;
  choices?: { text: string; value: string }[];
  correctAnswer: string | string[];
  sentence?: string[];
}

// --- User Profile Functions ---
export const createUserProfile = async (uid: string, profileData: Omit<UserProfile, 'createdAt'>) => {
  const userDocRef = doc(db, 'users', uid);
  await setDoc(userDocRef, {
    ...profileData,
    createdAt: Timestamp.now(),
    languagesLearned: [],
    achievements: [],
  });
};

export const getUserProfile = async (uid: string): Promise<any | null> => {
  const userDocRef = doc(db, 'users', uid);
  const userDoc = await getDoc(userDocRef);
  if (userDoc.exists()) {
    return { id: userDoc.id, ...userDoc.data() } as any;
  }
  return null;
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  const userDocRef = doc(db, 'users', uid);
  await updateDoc(userDocRef, data as any);
};

export const addLanguageToLearned = async (uid: string, languageId: string, languageName: string) => {
  const userDocRef = doc(db, 'users', uid);
  await updateDoc(userDocRef, {
    languagesLearned: arrayUnion({
      languageId,
      languageName,
      progress: 0,
      level: 1,
      lastAccessed: Timestamp.now(),
    }),
  });
};

export const updateLanguageProgress = async (
  uid: string,
  languageId: string,
  newProgress: number,
  newLevel: number,
) => {
  const userDocRef = doc(db, 'users', uid);
  const userDoc = await getDoc(userDocRef);
  if (userDoc.exists()) {
    const userData = userDoc.data() as any;
    const updatedLanguages = (userData.languagesLearned || []).map((lang: any) =>
      lang.languageId === languageId ? { ...lang, progress: newProgress, level: newLevel, lastAccessed: Timestamp.now() } : lang,
    );
    await updateDoc(userDocRef, { languagesLearned: updatedLanguages });
  }
};

// --- Language Functions ---
export const getLanguages = async (): Promise<Language[]> => {
  const languagesCol = collection(db, 'languages');
  const languageSnapshot = await getDocs(languagesCol);
  const languageList = languageSnapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as Language[];
  return languageList;
};

export const getLanguageById = async (id: string): Promise<Language | null> => {
  const languageDocRef = doc(db, 'languages', id);
  const languageDoc = await getDoc(languageDocRef);
  if (languageDoc.exists()) {
    return { id: languageDoc.id, ...languageDoc.data() } as Language;
  }
  return null;
};

export const searchLanguages = async (queryText: string): Promise<Language[]> => {
  const languagesCol = collection(db, 'languages');
  const q = query(
    languagesCol,
    where('name', '>=', queryText),
    where('name', '<=', queryText + '\uf8ff'),
  );
  const languageSnapshot = await getDocs(q);
  const languageList = languageSnapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as Language[];
  return languageList;
};

export const getLanguagesByCategory = async (category: string): Promise<Language[]> => {
  const languagesCol = collection(db, 'languages');
  const q = query(
    languagesCol,
    where('categories', 'array-contains', category),
  );
  const languageSnapshot = await getDocs(q);
  const languageList = languageSnapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as Language[];
  return languageList;
};

// --- Quiz Functions ---
export const getQuizzesForLanguageAndLevel = async (
  languageId: string,
  level: number,
): Promise<QuizItem[]> => {
  const quizzesCol = collection(db, `languages/${languageId}/quizzes`);
  const q = query(quizzesCol, where('level', '==', level));
  const quizSnapshot = await getDocs(q);
  const quizList = quizSnapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as QuizItem[];
  return quizList;
};

// --- Compatibility wrapper used by screens: getLessonQuestions ---
export const getLessonQuestions = async (languageId: string, lessonId: string): Promise<Question[]> => {
  try {
    // Try to interpret lessonId as level number
    const levelNum = Number(lessonId);
    const levelToFetch = !isNaN(levelNum) && levelNum > 0 ? levelNum : 1;
    const quizzes = await getQuizzesForLanguageAndLevel(languageId, levelToFetch);

    const mapped: Question[] = quizzes.map((q: any) => {
      // Normalize fields
      const typeMap: any = {
        'multiple-choice': 'multiple-choice',
        'text-input': 'text-input',
        'drag-and-drop': 'drag-and-drop',
        'picture': 'multiple-choice',
        'sentence_translation': 'text-input',
        'sentence_arrangement': 'drag-and-drop',
      };
      const t = typeMap[q.type] || (q.type as string) || 'multiple-choice';
      return {
        id: q.id || '',
        type: t,
        question: q.question || q.title || '',
        image: q.imageUrl || q.image,
        audio: q.audioUrl || q.audio,
        choices: q.choices || q.options || undefined,
        correctAnswer: q.correctAnswer ?? q.correctAnswer,
        sentence: Array.isArray(q.sentence) ? q.sentence : (q.sentence ? String(q.sentence).split(' ') : undefined),
      } as Question;
    });

    return mapped;
  } catch (err) {
    console.error('getLessonQuestions error', err);
    return [];
  }
};

// --- Achievements (demo) ---
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  target: number;
  progress: number;
  earned: boolean;
}

export const getAchievements = async (uid: string): Promise<Achievement[]> => {
  const userProfile = await getUserProfile(uid);
  const userAchievements = userProfile?.achievements || [];

  return [
    { id: 'studious', name: 'Studious', description: 'You have completed this lesson 10 times.', icon: 'book', target: 10, progress: 7, earned: userAchievements.includes('studious') },
    { id: 'quickie', name: 'Quickie', description: 'You have completed this quiz in less than 3 minutes, 10 times.', icon: 'timer', target: 10, progress: 5, earned: userAchievements.includes('quickie') },
    { id: 'ambitious', name: 'Ambitious', description: 'You have achieved 15 milestones.', icon: 'trophy', target: 15, progress: 12, earned: userAchievements.includes('ambitious') },
    { id: 'perfectionist', name: 'Perfectionist', description: 'You have scored 100% on quizzes 20 times.', icon: 'medal', target: 20, progress: 10, earned: userAchievements.includes('perfectionist') },
    { id: 'first_language', name: 'First Language', description: 'Completed your first language course.', icon: 'flag', target: 1, progress: userProfile?.languagesLearned && userProfile.languagesLearned.length > 0 ? 1 : 0, earned: userAchievements.includes('first_language') },
  ];
};

export const addAchievementToUser = async (uid: string, achievementId: string) => {
  const userDocRef = doc(db, 'users', uid);
  await updateDoc(userDocRef, {
    achievements: arrayUnion(achievementId),
  });
};