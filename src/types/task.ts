export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  createdAt: number; // epoch ms
  dueAt?: number;    // epoch ms
  deadline?: number; // epoch ms (hard deadline)
  priority: Priority;
  completed: boolean;
  category?: string;
}
