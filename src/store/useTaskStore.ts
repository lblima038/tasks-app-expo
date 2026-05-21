import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { TaskItem } from '../utils/handle-api';

const baseURL = process.env.EXPO_PUBLIC_API_URL;

// Interface para tipificar uma tarefa individual
export interface Task extends TaskItem {
  // Já herda: _id, text, completed?, dueDate?
}

// Interface para o estado completo do store
export interface TaskState {
  // Estado
  tasks: Task[];
  loading: boolean;

  // Ações de Leitura
  fetchTasks: () => Promise<void>;

  // Ações de Criação
  addTask: (text: string, completed: boolean, dueDate: string | null) => Promise<void>;

  // Ações de Atualização
  updateTask: (taskId: string, text: string, completed: boolean, dueDate: string | null) => Promise<void>;
  toggleTaskCompleted: (taskId: string) => Promise<void>;

  // Ações de Deleção
  deleteTask: (taskId: string) => Promise<void>;
  deleteAllTasks: () => void;

  // Ações Auxiliares
  setLoading: (loading: boolean) => void;
}

// Store Zustand tipado com persistência local
export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      loading: false,

      fetchTasks: async () => {
        set({ loading: true });
        try {
          const { data } = await axios.get<Task[]>(`${baseURL}`);
          set({ tasks: data });
        } catch (error) {
          console.error('Erro ao buscar tarefas:', error);
        } finally {
          set({ loading: false });
        }
      },

      addTask: async (text: string, completed: boolean, dueDate: string | null) => {
        try {
          await axios.post(`${baseURL}/save`, { text, completed, dueDate });
          await get().fetchTasks();
        } catch (error) {
          console.error('Erro ao adicionar tarefa:', error);
        }
      },

      updateTask: async (taskId: string, text: string, completed: boolean, dueDate: string | null) => {
        try {
          await axios.post(`${baseURL}/update`, { _id: taskId, text, completed, dueDate });
          await get().fetchTasks();
        } catch (error) {
          console.error('Erro ao atualizar tarefa:', error);
        }
      },

      toggleTaskCompleted: async (taskId: string) => {
        const currentTask = get().tasks.find((t) => t._id === taskId);
        if (currentTask) {
          await get().updateTask(
            taskId,
            currentTask.text,
            !currentTask.completed,
            currentTask.dueDate || null
          );
        }
      },

      deleteTask: async (taskId: string) => {
        try {
          await axios.post(`${baseURL}/delete`, { _id: taskId });
          set((state) => ({
            tasks: state.tasks.filter((task) => task._id !== taskId),
          }));
        } catch (error) {
          console.error('Erro ao deletar tarefa:', error);
        }
      },

      deleteAllTasks: () => {
        set({ tasks: [] });
      },

      setLoading: (loading: boolean) => set({ loading }),
    }),
    {
      name: 'task-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ tasks: state.tasks }),
    }
  )
);
