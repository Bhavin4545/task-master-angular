import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, Subtask, Priority, Category } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
      <div class="bg-slate-800 rounded-t-2xl sm:rounded-2xl shadow-2xl w-full sm:max-w-2xl border border-slate-700 max-h-[92vh] flex flex-col">

        <!-- Header -->
        <div class="p-4 sm:p-6 border-b border-slate-700 flex-shrink-0">
          <div class="flex items-center justify-between">
            <h2 class="text-lg sm:text-2xl font-bold text-white flex items-center gap-2">
              <svg class="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
              </svg>
              {{ initialTask ? 'Edit Task' : 'New Task' }}
            </h2>
            <!-- Close button for mobile -->
            <button (click)="cancel.emit()" class="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 transition-colors touch-manipulation">
              <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Scrollable form body -->
        <div class="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">

          <!-- Title -->
          <div>
            <label class="block text-sm font-medium text-slate-200 mb-1.5">
              Task Title <span class="text-rose-400">*</span>
            </label>
            <input
              type="text"
              [(ngModel)]="title"
              placeholder="Enter task title..."
              class="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700 border rounded-lg text-white text-sm placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
              [class.border-rose-500]="errors['title']"
              [class.border-slate-600]="!errors['title']"
            />
            <p *ngIf="errors['title']" class="mt-1 text-xs text-rose-400">{{ errors['title'] }}</p>
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-slate-200 mb-1.5">Description</label>
            <textarea
              [(ngModel)]="description"
              rows="2"
              placeholder="Enter task description..."
              class="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none transition-all">
            </textarea>
          </div>

          <!-- Priority + Category -->
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-sm font-medium text-slate-200 mb-1.5">Priority</label>
              <select [(ngModel)]="priority"
                class="w-full px-3 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-200 mb-1.5">Category</label>
              <select [(ngModel)]="category"
                class="w-full px-3 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all">
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="shopping">Shopping</option>
                <option value="health">Health</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <!-- Due Date -->
          <div>
            <label class="block text-sm font-medium text-slate-200 mb-1.5">Due Date</label>
            <input
              type="date"
              [(ngModel)]="dueDate"
              class="w-full px-3 sm:px-4 py-2.5 bg-slate-700 border rounded-lg text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
              [class.border-rose-500]="errors['dueDate']"
              [class.border-slate-600]="!errors['dueDate']"
            />
            <p *ngIf="errors['dueDate']" class="mt-1 text-xs text-rose-400">{{ errors['dueDate'] }}</p>
          </div>

          <!-- Subtasks -->
          <div>
            <label class="block text-sm font-medium text-slate-200 mb-1.5">Subtasks</label>
            <div class="flex gap-2 mb-2">
              <input
                type="text"
                [(ngModel)]="newSubtaskTitle"
                (keydown.enter)="addSubtask(); $event.preventDefault()"
                placeholder="Add a subtask..."
                class="flex-1 px-3 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
              />
              <button type="button" (click)="addSubtask()"
                class="px-3 sm:px-4 py-2.5 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-medium text-sm touch-manipulation">
                Add
              </button>
            </div>

            <div *ngIf="subtasks.length > 0" class="space-y-1.5 max-h-32 overflow-y-auto">
              <div *ngFor="let st of subtasks"
                class="flex items-center gap-2 p-2 bg-slate-700/50 rounded-lg border border-slate-600">
                <button type="button" (click)="toggleSubtask(st.id)" class="touch-manipulation">
                  <svg *ngIf="st.completed" class="w-5 h-5 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
                  </svg>
                  <svg *ngIf="!st.completed" class="w-5 h-5 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                  </svg>
                </button>
                <span class="flex-1 text-sm"
                  [class.line-through]="st.completed"
                  [class.text-slate-500]="st.completed"
                  [class.text-slate-200]="!st.completed">
                  {{ st.title }}
                </span>
                <button type="button" (click)="removeSubtask(st.id)" class="text-rose-400 hover:text-rose-300 touch-manipulation p-1">
                  <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Mark completed (edit mode only) -->
          <div *ngIf="initialTask" class="flex items-center gap-2">
            <input type="checkbox" id="completed" [(ngModel)]="completed"
              class="w-4 h-4 text-cyan-600 rounded focus:ring-2 focus:ring-cyan-500" />
            <label for="completed" class="text-sm font-medium text-slate-200">Mark as completed</label>
          </div>

        </div>

        <!-- Actions - sticky footer -->
        <div class="flex gap-3 p-4 sm:p-6 border-t border-slate-700 flex-shrink-0">
          <button type="button" (click)="cancel.emit()"
            class="flex-1 sm:flex-none px-4 sm:px-6 py-3 text-slate-300 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors font-medium text-sm touch-manipulation">
            Cancel
          </button>
          <button type="button" (click)="handleSubmit()"
            class="flex-1 sm:flex-none px-4 sm:px-6 py-3 text-white bg-cyan-600 rounded-lg hover:bg-cyan-700 transition-colors font-medium text-sm touch-manipulation">
            {{ initialTask ? 'Update Task' : 'Create Task' }}
          </button>
        </div>

      </div>
    </div>
  `
})
export class TaskFormComponent implements OnInit {
  @Input() initialTask?: Task;
  @Output() submitTask = new EventEmitter<Omit<Task, 'id' | 'createdAt'>>();
  @Output() cancel = new EventEmitter<void>();

  title = '';
  description = '';
  priority: Priority = 'medium';
  category: Category = 'personal';
  dueDate = '';
  completed = false;
  subtasks: Subtask[] = [];
  newSubtaskTitle = '';
  errors: Record<string, string> = {};

  ngOnInit() {
    if (this.initialTask) {
      this.title = this.initialTask.title;
      this.description = this.initialTask.description;
      this.priority = this.initialTask.priority;
      this.category = this.initialTask.category;
      this.dueDate = this.initialTask.dueDate;
      this.completed = this.initialTask.completed;
      this.subtasks = [...this.initialTask.subtasks];
    }
  }

  addSubtask() {
    const t = this.newSubtaskTitle.trim();
    if (t) {
      this.subtasks = [...this.subtasks, { id: Date.now().toString(), title: t, completed: false }];
      this.newSubtaskTitle = '';
    }
  }

  removeSubtask(id: string) {
    this.subtasks = this.subtasks.filter(s => s.id !== id);
  }

  toggleSubtask(id: string) {
    this.subtasks = this.subtasks.map(s => s.id === id ? { ...s, completed: !s.completed } : s);
  }

  handleSubmit() {
    this.errors = {};
    if (!this.title.trim()) {
      this.errors['title'] = 'Task title is required';
    }
    if (this.dueDate) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (new Date(this.dueDate) < today) {
        this.errors['dueDate'] = 'Due date cannot be in the past';
      }
    }
    if (Object.keys(this.errors).length > 0) return;

    this.submitTask.emit({
      title: this.title.trim(),
      description: this.description.trim(),
      priority: this.priority,
      category: this.category,
      dueDate: this.dueDate,
      completed: this.completed,
      subtasks: this.subtasks,
    });
  }
}