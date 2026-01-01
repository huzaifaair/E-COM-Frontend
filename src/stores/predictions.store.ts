import { create } from 'zustand';
import type { Prediction, UserStats } from '../types/api.types';

interface PredictionsState {
  recentPredictions: Prediction[];
  favorites: Prediction[];
  stats: UserStats | null;
  setRecentPredictions: (predictions: Prediction[]) => void;
  addFavorite: (prediction: Prediction) => void;
  removeFavorite: (id: string) => void;
  setStats: (stats: UserStats) => void;
  updatePrediction: (id: string, updates: Partial<Prediction>) => void;
}

export const usePredictionsStore = create<PredictionsState>((set) => ({
  recentPredictions: [],
  favorites: [],
  stats: null,
  setRecentPredictions: (predictions) => set({ recentPredictions: predictions }),
  addFavorite: (prediction) => set((state) => ({
    favorites: [...state.favorites, prediction]
  })),
  removeFavorite: (id) => set((state) => ({
    favorites: state.favorites.filter(f => f.id !== id)
  })),
  setStats: (stats) => set({ stats }),
  updatePrediction: (id, updates) => set((state) => ({
    recentPredictions: state.recentPredictions.map(p =>
      p.id === id ? { ...p, ...updates } : p
    ),
    favorites: state.favorites.map(p =>
      p.id === id ? { ...p, ...updates } : p
    ),
  })),
}));