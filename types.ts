
export type User = {
  username: string;
  role: 'student' | 'admin';
  grade?: number;
  subscriptionPlan?: SubscriptionPlan;
  subscriptionEnd?: number; // Timestamp
  achievements?: string[]; // Array of unlocked achievement IDs
  loginStreak?: number;
  lastLoginDate?: string; // YYYY-MM-DD
  completedQuizzes?: number;
  // New Gamification Fields
  coins?: number;
  inventory?: string[]; // Array of item IDs owned
  equippedFrame?: string; // ID of the equipped avatar frame
  equippedTheme?: string; // ID of the equipped background theme
  equippedAvatar?: string; // ID of the equipped avatar image
  // New Features
  activityLog?: Record<string, number>; // YYYY-MM-DD -> intensity (number of quizzes/sessions)
  bookmarkedQuestionIds?: string[];
  seenQuestionIds?: string[]; // List of question IDs that have been presented to the user
  totalFocusMinutes?: number;
  equippedTitle?: string; // ID of the equipped title
};

export type SubscriptionPlan = '7_days' | '1_month' | '3_months' | '6_months' | '1_year';

export type Question = {
  id?: string; // Added ID for bookmarking
  text: string;
  options: string[];
  answer: number;
  topic: string;
  difficulty: 'dễ' | 'trung bình' | 'khó';
  imageUrl?: string;
};

export type BankQuestion = Question & {
    grade: number;
};

export type Page = 
  | 'login' 
  | 'home' 
  | 'quiz' 
  | 'results' 
  | 'review' 
  | 'leaderboard' 
  | 'admin'
  | 'profile'
  | 'flashcards'
  | 'shop'
  | 'focus'
  | 'notebook'
  | 'library'; // New Page

export type QuizMode = 'test' | 'practice';
export type QuizSubject = 'Toán học' | 'Tiếng Anh' | 'Tổng hợp';

export type QuizState = {
  level: number;
  questions: Question[];
  answers: (number | null)[];
  currentIndex: number;
  timeRemaining: number;
  startTime: number | null; // Can be null before countdown finishes
  mode: QuizMode;
  subject: QuizSubject;
};

export type SavedQuizState = {
  level: number;
  questions: Question[];
  answers: (number | null)[];
  index: number;
  time: number;
  timestamp: number;
};

export type TopicAnalysis = {
  [key: string]: {
    total: number;
    correct: number;
  };
};

export interface LeaderboardEntry {
    rank: number;
    name: string;
    classLevel: number;
    score: string;
    time: string;
}

export type Achievement = {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
};

export type ShopItemType = 'frame' | 'theme' | 'title' | 'avatar';

export interface ShopItem {
    id: string;
    type: ShopItemType;
    name: string;
    description: string;
    price: number;
    previewClass: string; // CSS class for previewing (border for frame, bg for theme)
    imageUrl?: string; // URL for avatar images
    isNew?: boolean; // Flag for new items
}

export type MascotType = 'dino' | 'robot' | 'owl' | 'custom';

export interface MascotConfig {
    type: MascotType;
    customUrl?: string; // Only used if type is 'custom'
}
