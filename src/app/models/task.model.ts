export type Priority = 'low' | 'medium' | 'high';
export type Category = 'work' | 'personal' | 'shopping' | 'health' | 'other';
export type SortOption = 'dueDate' | 'priority' | 'createdAt';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  category: Category;
  dueDate: string;
  completed: boolean;
  createdAt: string;
  subtasks: Subtask[];
}

export interface FilterState {
  search: string;
  priority: Priority | 'all';
  category: Category | 'all';
  status: 'all' | 'active' | 'completed';
}

export const PRIORITY_COLORS: Record<Priority, string> = {
  low: 'bg-emerald-900/30 text-emerald-400 border border-emerald-700',
  medium: 'bg-amber-900/30 text-amber-400 border border-amber-700',
  high: 'bg-rose-900/30 text-rose-400 border border-rose-700',
};

export const PRIORITY_ORDER: Record<Priority, number> = { high: 3, medium: 2, low: 1 };

export const CATEGORY_COLORS: Record<Category, string> = {
  work: 'bg-cyan-900/20 text-cyan-400',
  personal: 'bg-fuchsia-900/20 text-fuchsia-400',
  shopping: 'bg-rose-900/20 text-rose-400',
  health: 'bg-teal-900/20 text-teal-400',
  other: 'bg-slate-900/20 text-slate-400',
};
