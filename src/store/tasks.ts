import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Task } from '@/types/task';
import { sortTasksSmart } from '@/utils/sort';

type State = {
  tasksByUser: Record<string, Record<string, Task>>;
  currentUid: string | null;
};

type Actions = {
  setUid: (uid: string | null) => void;
  addTask: (t: Omit<Task, 'id' | 'createdAt'>) => string;
  updateTask: (id: string, patch: Partial<Task>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  getTasks: () => Task[];
  clearAll: () => void;
};

const useTaskStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      tasksByUser: {},
      currentUid: null,
      setUid: (uid) => set({ currentUid: uid }),
      addTask: (t) => {
        const id = Math.random().toString(36).slice(2);
        const uid = get().currentUid || 'guest';
        const userTasks = get().tasksByUser[uid] || {};
        const newTask: Task = { id, createdAt: Date.now(), completed: false, ...t };
        set({
          tasksByUser: {
            ...get().tasksByUser,
            [uid]: { ...userTasks, [id]: newTask },
          },
        });
        return id;
      },
      updateTask: (id, patch) => {
        const uid = get().currentUid || 'guest';
        const userTasks = get().tasksByUser[uid] || {};
        const existing = userTasks[id];
        if (!existing) return;
        set({
          tasksByUser: {
            ...get().tasksByUser,
            [uid]: { ...userTasks, [id]: { ...existing, ...patch } },
          },
        });
      },
      toggleTask: (id) => {
        const uid = get().currentUid || 'guest';
        const userTasks = get().tasksByUser[uid] || {};
        const existing = userTasks[id];
        if (!existing) return;
        set({
          tasksByUser: {
            ...get().tasksByUser,
            [uid]: { ...userTasks, [id]: { ...existing, completed: !existing.completed } },
          },
        });
      },
      deleteTask: (id) => {
        const uid = get().currentUid || 'guest';
        const userTasks = get().tasksByUser[uid] || {};
        const {[id]: _, ...rest} = userTasks;
        set({
          tasksByUser: {
            ...get().tasksByUser,
            [uid]: rest,
          },
        });
      },
      getTasks: () => {
        const uid = get().currentUid || 'guest';
        const userTasks = get().tasksByUser[uid] || {};
        const arr = Object.values(userTasks);
        return sortTasksSmart(arr);
      },
      clearAll: () => set({ tasksByUser: {} }),
    }),
    {
      name: 'task-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useTaskStore;
