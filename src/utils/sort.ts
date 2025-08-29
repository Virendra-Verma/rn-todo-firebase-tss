import { Task } from '@/types/task';

// Heuristic score: lower is better (so we sort ascending)
// Factors:
// - Time urgency: tasks with earlier dueAt/deadline rank higher
// - Priority weight: high > medium > low
// - Completion: incomplete first
export function sortTasksSmart(tasks: Task[]): Task[] {
  const now = Date.now();
  const priWeight = (p: Task['priority']) => (p === 'high' ? 0 : p === 'medium' ? 1 : 2);
  const normTime = (t?: number) => (t ? Math.max(0, t - now) / (1000 * 60 * 60) : 9999); // hours until event

  return [...tasks].sort((a, b) => {
    const aTime = Math.min(normTime(a.dueAt), normTime(a.deadline));
    const bTime = Math.min(normTime(b.dueAt), normTime(b.deadline));

    const aScore = (a.completed ? 1000 : 0) + priWeight(a.priority) * 5 + aTime;
    const bScore = (b.completed ? 1000 : 0) + priWeight(b.priority) * 5 + bTime;

    if (aScore !== bScore) return aScore - bScore;
    return (a.createdAt || 0) - (b.createdAt || 0);
  });
}
