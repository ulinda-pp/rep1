import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface DiaryEntry {
  id: string;
  foodName: string;
  amountG: number;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  loggedAt: string;
}

function computeTotals(entries: DiaryEntry[]) {
  const today = new Date().toDateString();
  const todayEntries = entries.filter(e => new Date(e.loggedAt).toDateString() === today);
  return {
    todayCalories: todayEntries.reduce((s, e) => s + e.calories, 0),
    todayProteinG: todayEntries.reduce((s, e) => s + e.proteinG, 0),
    todayFatG: todayEntries.reduce((s, e) => s + e.fatG, 0),
    todayCarbsG: todayEntries.reduce((s, e) => s + e.carbsG, 0),
  };
}

interface DiaryState {
  entries: DiaryEntry[];
  todayCalories: number;
  todayProteinG: number;
  todayFatG: number;
  todayCarbsG: number;
  addEntry: (entry: DiaryEntry) => void;
  removeEntry: (id: string) => void;
  setEntries: (entries: DiaryEntry[]) => void;
}

export const useDiaryStore = create<DiaryState>()(
  persist(
    (set, get) => ({
      entries: [],
      todayCalories: 0,
      todayProteinG: 0,
      todayFatG: 0,
      todayCarbsG: 0,
      addEntry: (entry) => {
        const entries = [...get().entries, entry];
        set({ entries, ...computeTotals(entries) });
      },
      removeEntry: (id) => {
        const entries = get().entries.filter((e) => e.id !== id);
        set({ entries, ...computeTotals(entries) });
      },
      setEntries: (entries) => set({ entries, ...computeTotals(entries) }),
    }),
    {
      name: 'fuellog-diary',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const totals = computeTotals(state.entries);
          state.todayCalories = totals.todayCalories;
          state.todayProteinG = totals.todayProteinG;
          state.todayFatG = totals.todayFatG;
          state.todayCarbsG = totals.todayCarbsG;
        }
      },
    }
  )
);
