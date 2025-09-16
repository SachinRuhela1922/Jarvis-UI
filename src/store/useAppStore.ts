import { create } from 'zustand';

interface AppState {
  // Theme & UI State
  isDarkMode: boolean;
  isCommandPanelOpen: boolean;
  isPresentationMode: boolean;
  
  // AI Assistant State
  isVoiceEnabled: boolean;
  isDemoMode: boolean;
  
  // 3D Scene State
  cameraPosition: [number, number, number];
  modelRotation: [number, number, number];
  sceneIntensity: number;
  
  // Performance
  showPerformancePanel: boolean;
  fps: number;
  
  // Actions
  toggleDarkMode: () => void;
  toggleCommandPanel: () => void;
  togglePresentationMode: () => void;
  toggleVoice: () => void;
  toggleDemo: () => void;
  setCameraPosition: (position: [number, number, number]) => void;
  setModelRotation: (rotation: [number, number, number]) => void;
  setSceneIntensity: (intensity: number) => void;
  togglePerformancePanel: () => void;
  setFps: (fps: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  isDarkMode: true,
  isCommandPanelOpen: true,
  isPresentationMode: false,
  isVoiceEnabled: false,
  isDemoMode: false,
  cameraPosition: [0, 0, 5],
  modelRotation: [0, 0, 0],
  sceneIntensity: 1,
  showPerformancePanel: false,
  fps: 60,
  
  // Actions
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  toggleCommandPanel: () => set((state) => ({ isCommandPanelOpen: !state.isCommandPanelOpen })),
  togglePresentationMode: () => set((state) => ({ isPresentationMode: !state.isPresentationMode })),
  toggleVoice: () => set((state) => ({ isVoiceEnabled: !state.isVoiceEnabled })),
  toggleDemo: () => set((state) => ({ isDemoMode: !state.isDemoMode })),
  setCameraPosition: (position) => set({ cameraPosition: position }),
  setModelRotation: (rotation) => set({ modelRotation: rotation }),
  setSceneIntensity: (intensity) => set({ sceneIntensity: intensity }),
  togglePerformancePanel: () => set((state) => ({ showPerformancePanel: !state.showPerformancePanel })),
  setFps: (fps) => set({ fps }),
}));