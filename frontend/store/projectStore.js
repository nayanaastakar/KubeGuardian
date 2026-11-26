'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
export const useProjectStore = create()(persist((set) => ({
    activeProject: null,
    projects: [],
    setActiveProject: (project) => set({ activeProject: project }),
    setProjects: (projects) => set({ projects }),
    clearActiveProject: () => set({ activeProject: null }),
}), {
    name: 'kubeguardian-project',
    partialize: (state) => ({ activeProject: state.activeProject }),
}));
