import { create } from "zustand";

// Main app store for managing tasks
export const useMainStore = create((set, get) => ({
  // State
  tasks: [],
  //Actions to set taskObjects

  addTask: (task) =>
    set((state) => ({
      tasks: [...state.tasks, task],
    })),

  //   // Actions
  //   updateTask: (taskId, partial) =>
  //     set((state) => ({
  //       tasks: state.tasks.map((t) =>
  //         t.taskId === taskId ? { ...t, ...partial } : t
  //       ),
  //     })),

  // removeTask: (taskId) =>
  //   set((state) => ({ tasks: state.tasks.filter((t) => t.taskId !== taskId) })),

  //   clearTasks: () => set({ tasks: [] }),
}));
