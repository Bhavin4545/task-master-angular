import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from './services/task.service';
import { Task, FilterState, SortOption } from './models/task.model';
import { TaskCardComponent } from './components/task-card/task-card.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { FilterBarComponent } from './components/filter-bar/filter-bar.component';
import { ProgressSummaryComponent } from './components/progress-summary/progress-summary.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TaskCardComponent,
    TaskFormComponent,
    FilterBarComponent,
    ProgressSummaryComponent,
    ConfirmDialogComponent,
    EmptyStateComponent,
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div class="max-w-6xl mx-auto px-4 py-10">

        <!-- Header -->
        <header class="mb-10">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
            <div>
              <h1 class="text-5xl font-black text-white mb-2">
                <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-fuchsia-500">
                  Task Master
                </span>
              </h1>
              <p class="text-slate-400 text-lg">Stay organized and boost your productivity</p>
            </div>
            <button
              (click)="showTaskForm.set(true)"
              class="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:from-cyan-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-2xl hover:shadow-cyan-500/50 font-bold text-lg">
              <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/>
              </svg>
              New Task
            </button>
          </div>
          <app-progress-summary [tasks]="taskService.tasks()"></app-progress-summary>
        </header>

        <!-- Content -->
        <div class="space-y-6">
          <app-filter-bar
            [filters]="taskService.filters()"
            [sortBy]="taskService.sortBy()"
            (filterChange)="taskService.setFilters($event)"
            (sortChange)="taskService.setSortBy($event)">
          </app-filter-bar>

          <!-- Empty state: no tasks at all -->
          <app-empty-state *ngIf="taskService.tasks().length === 0"></app-empty-state>

          <!-- No filter matches -->
          <div *ngIf="taskService.tasks().length > 0 && taskService.filteredTasks().length === 0"
            class="text-center py-16">
            <p class="text-slate-400 text-lg">No tasks match your current filters.</p>
          </div>

          <!-- Task list -->
          <div *ngIf="taskService.filteredTasks().length > 0" class="grid gap-4">
            <app-task-card
              *ngFor="let task of taskService.filteredTasks(); trackBy: trackById"
              [task]="task"
              (toggle)="taskService.toggleTask($event)"
              (edit)="startEdit($event)"
              (delete)="confirmDelete($event)">
            </app-task-card>
          </div>
        </div>
      </div>

      <!-- Create form -->
      <app-task-form
        *ngIf="showTaskForm()"
        (submitTask)="handleCreate($event)"
        (cancel)="showTaskForm.set(false)">
      </app-task-form>

      <!-- Edit form -->
      <app-task-form
        *ngIf="editingTask()"
        [initialTask]="editingTask()!"
        (submitTask)="handleUpdate($event)"
        (cancel)="editingTask.set(null)">
      </app-task-form>

      <!-- Delete confirm dialog -->
      <app-confirm-dialog
        [isOpen]="!!deletingTaskId()"
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        (confirm)="handleDelete()"
        (cancel)="deletingTaskId.set(null)">
      </app-confirm-dialog>
    </div>
  `
})
export class AppComponent {
  taskService = inject(TaskService);

  showTaskForm = signal(false);
  editingTask = signal<Task | null>(null);
  deletingTaskId = signal<string | null>(null);

  trackById(_: number, task: Task): string {
    return task.id;
  }

  startEdit(task: Task) {
    this.editingTask.set(task);
  }

  confirmDelete(id: string) {
    this.deletingTaskId.set(id);
  }

  handleCreate(data: Omit<Task, 'id' | 'createdAt'>) {
    this.taskService.addTask(data);
    this.showTaskForm.set(false);
  }

  handleUpdate(data: Omit<Task, 'id' | 'createdAt'>) {
    const t = this.editingTask();
    if (t) {
      this.taskService.updateTask(t.id, data);
      this.editingTask.set(null);
    }
  }

  handleDelete() {
    const id = this.deletingTaskId();
    if (id) {
      this.taskService.deleteTask(id);
      this.deletingTaskId.set(null);
    }
  }
}
