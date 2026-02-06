// types/types.ts
import { Timestamp } from "firebase/firestore";

// Data models
export interface LanguageProgress {
  languageId: string;
  languageName: string;
  level: number;
  progress: number;
  lastAccessed: Timestamp | Date;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  age: number;
  profilePic: string;
  createdAt: Timestamp | Date;
  languagesLearned: LanguageProgress[];
  totalLearningHours: number;
  achievements: string[];
}

export interface Language {
  id: string;
  name: string;
  origin: string;
  description: string;
  image: string;
  thumbnail: string;
  activeParticipants: number;
  levels: {
    name: string;
    duration: string;
    progress: number;
    total: number;
  }[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  progressGoal: number;
  userProgress?: number;
  isCompleted?: boolean;
}

export interface Question {
  id: string;
  type: "multiple-choice" | "text-input" | "drag-and-drop";
  question: string;
  image?: string;
  audio?: string;
  choices?: { text: string; value: string }[];
  correctAnswer: string | string[];
  sentence?: string[];
}

// Navigation types (if you use them)
export type AuthStackParamList = {
  Login: undefined;
  RegisterName: undefined;
  RegisterEmail: { name: string };
  RegisterAge: { name: string; email: string };
  RegisterPassword: { name: string; email: string; age: number };
};

export type LearnStackParamList = {
  Home: undefined;
  LearningPage: { languageId: string; languageName: string };
  TestPage1: { languageId: string; lessonId: string };
  TestPage2: { languageId: string; lessonId: string };
  TestPage3: { languageId: string; lessonId: string };
};

export type SearchStackParamList = {
  Search: undefined;
  LanguageDetail: { languageId: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
  Settings: undefined;
  Privacy: undefined;
  Achievements: undefined;
};

export type MainTabParamList = {
  LearnTab: any;
  SearchTab: any;
  AchievementTab: any;
  ProfileTab: any;
};

export type RootStackParamList = {
  Splash: undefined;
  AuthStack: any;
  MainTab: any;
  NoNetwork: undefined;
};