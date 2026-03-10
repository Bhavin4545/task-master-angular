import { Injectable, signal, computed } from '@angular/core';
import { Task, FilterState, SortOption, PRIORITY_ORDER } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly STORAGE_KEY = 'tasks';

  // State signals
  tasks = signal<Task[]>(this.loadFromStorage());
  filters = signal<FilterState>({
    search: '',
    priority: 'all',
    category: 'all',
    status: 'all',
  });
  sortBy = signal<SortOption>('createdAt');

  // Computed filtered + sorted tasks
  filteredTasks = computed(() => {
    const f = this.filters();
    const sort = this.sortBy();
    let list = this.tasks().filter(task => {
      const matchesSearch =
        task.title.toLowerCase().includes(f.search.toLowerCase()) ||
        task.description.toLowerCase().includes(f.search.toLowerCase());
      const matchesPriority = f.priority === 'all' || task.priority === f.priority;
      const matchesCategory = f.category === 'all' || task.category === f.category;
      const matchesStatus =
        f.status === 'all' ||
        (f.status === 'completed' && task.completed) ||
        (f.status === 'active' && !task.completed);
      return matchesSearch && matchesPriority && matchesCategory && matchesStatus;
    });

    list = [...list].sort((a, b) => {
      if (sort === 'priority') {
        return PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority];
      } else if (sort === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      } else {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
    return list;
  });

  addTask(taskData: Omit<Task, 'id' | 'createdAt'>): void {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    this.tasks.update(tasks => [newTask, ...tasks]);
    this.saveToStorage();
  }

  updateTask(id: string, taskData: Omit<Task, 'id' | 'createdAt'>): void {
    this.tasks.update(tasks =>
      tasks.map(t => t.id === id ? { ...taskData, id: t.id, createdAt: t.createdAt } : t)
    );
    this.saveToStorage();
  }

  toggleTask(id: string): void {
    this.tasks.update(tasks =>
      tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
    this.saveToStorage();
  }

  deleteTask(id: string): void {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
    this.saveToStorage();
  }

  setFilters(filters: FilterState): void {
    this.filters.set(filters);
  }

  setSortBy(sort: SortOption): void {
    this.sortBy.set(sort);
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks()));
    } catch (e) {
      console.error('Failed to save tasks:', e);
    }
  }

  private loadFromStorage(): Task[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }
}
