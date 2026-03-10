import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, PRIORITY_COLORS, CATEGORY_COLORS } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="bg-slate-800 rounded-xl shadow-lg border-2 p-4 transition-all hover:shadow-xl hover:border-slate-600"
      [class.border-rose-500]="isOverdue"
      [class.border-slate-700]="!isOverdue"
      [class.opacity-60]="task.completed">

      <div class="flex items-start gap-3">
        <!-- Toggle button -->
        <button (click)="toggle.emit(task.id)" class="mt-1 flex-shrink-0">
          <svg *ngIf="task.completed" class="w-6 h-6 text-emerald-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/>
          </svg>
          <svg *ngIf="!task.completed" class="w-6 h-6 text-slate-500 hover:text-cyan-400 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
        </button>

        <div class="flex-1 min-w-0">
          <!-- Title row -->
          <div class="flex items-start justify-between gap-2 mb-2">
            <h3 class="font-bold text-white text-base sm:text-lg break-words" [class.line-through]="task.completed" [class.text-slate-500]="task.completed">
              {{ task.title }}
            </h3>
            <!-- Edit/Delete buttons -->
            <div class="flex gap-1 flex-shrink-0">
              <button (click)="edit.emit(task)" class="p-2 text-cyan-400 hover:bg-cyan-400/10 rounded-lg transition-colors touch-manipulation">
                <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
              </button>
              <button (click)="delete.emit(task.id)" class="p-2 text-rose-400 hover:bg-rose-400/10 rounded-lg transition-colors touch-manipulation">
                <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Description -->
          <p *ngIf="task.description" class="text-sm text-slate-300 mb-3 break-words">{{ task.description }}</p>

          <!-- Badges -->
          <div class="flex flex-wrap items-center gap-1.5 mb-3">

            <span [class]="'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ' + priorityClass">
              <svg class="w-3 h-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
              </svg>
              {{ task.priority | uppercase }}
            </span>

            <span [class]="'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ' + categoryClass">
              <svg class="w-3 h-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
              </svg>
              {{ task.category | titlecase }}
            </span>

            <span *ngIf="task.dueDate"
              [class]="'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ' + (isOverdue ? 'bg-rose-900 text-rose-400' : 'bg-cyan-900 text-cyan-400')">
              <svg class="w-3 h-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              {{ task.dueDate | date:'mediumDate' }}
              <span *ngIf="isOverdue">(Overdue)</span>
            </span>

          </div>

          <!-- Subtasks -->
          <div *ngIf="task.subtasks.length > 0" class="space-y-2">
            <button (click)="expanded = !expanded"
              class="flex items-center gap-2 text-sm text-slate-300 hover:text-slate-200 transition-colors touch-manipulation">
              <svg *ngIf="!expanded" class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
              <svg *ngIf="expanded" class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
              </svg>
              <span class="font-medium">Subtasks ({{ completedSubtasks }}/{{ task.subtasks.length }})</span>
            </button>

            <div *ngIf="expanded" class="space-y-1 pl-3 border-l-2 border-slate-600 mt-2">
              <div *ngFor="let subtask of task.subtasks" class="flex items-center gap-2 text-sm py-0.5">
                <svg *ngIf="subtask.completed" class="w-4 h-4 text-cyan-400 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
                </svg>
                <svg *ngIf="!subtask.completed" class="w-4 h-4 text-slate-500 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                </svg>
                <span [class.line-through]="subtask.completed" [class.text-slate-500]="subtask.completed" [class.text-slate-300]="!subtask.completed" class="break-words">
                  {{ subtask.title }}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  `
})
export class TaskCardComponent {
  @Input() set task(val: Task) {
    this._task = val;
    this.isOverdue = !!val.dueDate && !val.completed && new Date(val.dueDate) < new Date();
    this.completedSubtasks = val.subtasks.filter(s => s.completed).length;
    this.priorityClass = PRIORITY_COLORS[val.priority];
    this.categoryClass = CATEGORY_COLORS[val.category];
  }
  get task(): Task { return this._task; }

  @Output() toggle = new EventEmitter<string>();
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();

  private _task!: Task;
  isOverdue = false;
  completedSubtasks = 0;
  priorityClass = '';
  categoryClass = '';
  expanded = false;
}