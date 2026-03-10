import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-progress-summary',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-slate-800 rounded-xl shadow-xl border border-slate-700 p-4 sm:p-6">
      <div class="flex items-center justify-between mb-3 sm:mb-4">
        <h2 class="text-base sm:text-lg font-bold text-white">Progress</h2>
        <span class="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
          {{ completedCount }}/{{ totalCount }}
        </span>
      </div>
      <div class="w-full bg-slate-700 rounded-full h-2.5 sm:h-3 overflow-hidden">
        <div
          class="bg-gradient-to-r from-cyan-500 via-blue-500 to-fuchsia-500 h-full rounded-full transition-all duration-700 ease-out shadow-lg shadow-cyan-500/20"
          [style.width.%]="percentage">
        </div>
      </div>
      <p class="text-xs sm:text-sm text-slate-400 mt-2 font-medium">
        {{ percentage.toFixed(0) }}% of tasks completed
      </p>
    </div>
  `
})
export class ProgressSummaryComponent {
  @Input() set tasks(value: Task[]) {
    this.completedCount = value.filter(t => t.completed).length;
    this.totalCount = value.length;
    this.percentage = this.totalCount > 0 ? (this.completedCount / this.totalCount) * 100 : 0;
  }

  completedCount = 0;
  totalCount = 0;
  percentage = 0;
}