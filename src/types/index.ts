export type Language = 'uz-lat' | 'uz-cyr' | 'ru';

export type SituationType = 
  | 'crossroad_priority'    // Teng ahamiyatsiz chorraha (Asosiy / Ikkinchi darajali yo'l)
  | 'crossroad_equal'       // Teng ahamiyatli chorraha (O'ngdagi to'siq qoidasi)
  | 'traffic_light'         // Svetoforli chorraha
  | 'road_sign'             // Yo'l belgisi ko'rsatmasi
  | 'roundabout'            // Aylanma harakat (Krug)
  | 'regulator'             // Tartibga soluvchi (Regulyirovshik)
  | 'medical'               // Birinchi tibbiy yordam
  | 'technical'             // Avtomobil texnik holati
  | 'none';

export interface RoadVehicle {
  id: string;
  name: string;
  color: string;
  direction: 'straight' | 'left' | 'right' | 'u_turn';
  hasPriority: boolean;
  isSpecial?: boolean; // Tez yordam, MXX, IIB mayoqchalari
}

export interface Question {
  id: string;
  ticketNumber: number;
  questionNumber: number;
  questionText: string;
  imageUrl?: string;        // Tashqi rasm yoki internet havolasi
  imageSource?: number;     // Expo require() orqali yuklangan mahalliy rasm
  situationType?: SituationType;
  roadSituation?: {
    type: SituationType;
    signTitle?: string;
    signDescription?: string;
    trafficLightState?: 'red' | 'yellow' | 'green';
    vehicles?: RoadVehicle[];
    notes?: string;
  };
  options: string[];
  correctAnswerIndex: number;
  officialRuleExplanation: string; // Yo'l harakati qoidasi bandi
  topicId: string;
}

export interface UserProgress {
  totalSolved: number;
  correctCount: number;
  wrongCount: number;
  dailyGoal: number;
  savedQuestionIds: string[];
  wrongQuestionIds: string[];
  masteredQuestionIds: string[];
}

export interface QuizQuestionResult {
  questionId: string;
  isCorrect: boolean;
}

export interface ExamHistoryEntry {
  id: string;
  kind: 'ticket' | 'real-exam' | 'other';
  title: string;
  correctCount: number;
  totalCount: number;
  completedAt: string;
  ticketNumber?: number;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  relatedQuestionId?: string;
}

export interface Topic {
  id: string;
  title: string;
  icon: string;
  color: string;
  questionCount: number;
  completedCount: number;
}

export interface BirthDate {
  day: number;
  month: number;
  year: number;
}

export interface UserProfile {
  isLoggedIn: boolean;
  firstName: string;
  lastName: string;
  phone: string;
  birthDate: BirthDate;
  avatarUri?: string;
}
