import { create } from 'zustand';

export interface MetricData {
  id: string;
  name: string;
  nameRu: string;
  current: number;
  potential: number;
  color: string;
  description: string;
  trend: number[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface AchievementBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  category: 'skin' | 'nutrition' | 'exercise' | 'sleep';
}

export interface FaceData {
  landmarks: { x: number; y: number }[];
  symmetry: number;
  goldenRatio: number;
  thirds: number[];
  fifths: number[];
}

export interface WeeklyProgress {
  week: number;
  date: string;
  chadScore: number;
  metrics: Record<string, number>;
}

export interface AppState {
  currentTab: string;
  faceData: FaceData | null;
  chadScore: { current: number; potential: number; history: number[] };
  metrics: MetricData[];
  chatMessages: ChatMessage[];
  checklistItems: ChecklistItem[];
  weeklyProgress: WeeklyProgress[];
  achievements: AchievementBadge[];
  hasScanned: boolean;
  isAnalyzing: boolean;
  transformationMode: '30' | '90' | 'max';
  capturedPhoto: string | null;

  setCurrentTab: (tab: string) => void;
  setFaceData: (data: FaceData) => void;
  setChadScore: (score: { current: number; potential: number; history: number[] }) => void;
  setMetrics: (metrics: MetricData[]) => void;
  addChatMessage: (message: ChatMessage) => void;
  toggleChecklistItem: (id: string) => void;
  setHasScanned: (val: boolean) => void;
  setIsAnalyzing: (val: boolean) => void;
  setTransformationMode: (mode: '30' | '90' | 'max') => void;
  setChatMessages: (messages: ChatMessage[]) => void;
  setCapturedPhoto: (photo: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentTab: 'landing',
  faceData: null,
  chadScore: { current: 4.2, potential: 8.8, history: [3.1, 3.4, 3.6, 3.8, 3.9, 4.0, 4.1, 4.2] },
  metrics: [],
  chatMessages: [],
  checklistItems: [],
  weeklyProgress: [],
  achievements: [],
  hasScanned: false,
  isAnalyzing: false,
  transformationMode: '90',
  capturedPhoto: null,

  setCurrentTab: (tab) => set({ currentTab: tab }),
  setFaceData: (data) => set({ faceData: data }),
  setChadScore: (score) => set({ chadScore: score }),
  setMetrics: (metrics) => set({ metrics }),
  addChatMessage: (message) => set((state) => ({ chatMessages: [...state.chatMessages, message] })),
  toggleChecklistItem: (id) => set((state) => ({
    checklistItems: state.checklistItems.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ),
  })),
  setHasScanned: (val) => set({ hasScanned: val }),
  setIsAnalyzing: (val) => set({ isAnalyzing: val }),
  setTransformationMode: (mode) => set({ transformationMode: mode }),
  setChatMessages: (messages) => set({ chatMessages: messages }),
  setCapturedPhoto: (photo) => set({ capturedPhoto: photo }),
}));
