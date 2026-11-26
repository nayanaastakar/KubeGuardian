import { create } from 'zustand';
export const useUiStore = create((set) => ({
    darkMode: true,
    setDarkMode: (value) => set(() => ({ darkMode: value }))
}));
