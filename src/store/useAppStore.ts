import { create } from 'zustand';

export interface UserState {
  uid: string | null;
  gender: string | null;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  bmi: number | null;
  goal: 'gain' | 'loss' | 'maintain' | null;
  conditions: string[];
  fitnessLevel: 'beginner' | 'intermediate' | 'pro' | null;
  wearableConnected: boolean;
}

interface AppStore {
  user: UserState | null;
  setUser: (user: UserState | null) => void;
  updateUser: (data: Partial<UserState>) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  updateUser: (data) => set((state) => ({ 
    user: state.user ? { ...state.user, ...data } : null 
  })),
}));
