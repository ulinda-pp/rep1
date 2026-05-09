import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface UserProfile {
  id: string;
  weightKg: number;
  heightCm: number;
  age: number;
  goal: 'bulk' | 'cut' | 'maintain';
  proteinTargetG: number;
  calorieTarget: number;
}

interface UserState {
  profile: UserProfile | null;
  _hasHydrated: boolean;
  setProfile: (profile: UserProfile) => void;
  setHasHydrated: (v: boolean) => void;
  clear: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: null,
      _hasHydrated: false,
      setProfile: (profile) => set({ profile }),
      setHasHydrated: (v) => set({ _hasHydrated: v }),
      clear: () => set({ profile: null }),
    }),
    {
      name: 'fuellog-user',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
