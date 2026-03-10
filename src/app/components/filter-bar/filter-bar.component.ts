import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterState, SortOption } from '../../models/task.model';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-slate-800 rounded-xl shadow-xl border border-slate-700 p-3 sm:p-4 space-y-3">
      <!-- Search + Filter toggle -->
      <div class="flex gap-2">
        <div class="flex-1 relative">
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 sm:w-5 sm:h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input
            type="text"
            [(ngModel)]="localSearch"
            (ngModelChange)="onSearchChange($event)"
            placeholder="Search tasks..."
            class="w-full pl-9 sm:pl-10 pr-3 py-2.5 sm:py-3 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
          />
        </div>
        <button
          (click)="showFilters = !showFilters"
          class="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-colors font-medium text-sm touch-manipulation">
          <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"/>
          </svg>
          <span class="hidden sm:inline">Filters</span>
          <svg *ngIf="!showFilters" class="w-3 h-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
          </svg>
          <svg *ngIf="showFilters" class="w-3 h-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
          </svg>
        </button>
      </div>

      <!-- Filter dropdowns -->
      <div *ngIf="showFilters" class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 pt-2 border-t border-slate-700">
        <div>
          <label class="block text-xs font-medium text-slate-400 mb-1">Status</label>
          <select [(ngModel)]="localFilters.status" (ngModelChange)="emit()"
            class="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all">
            <option value="all">All Tasks</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-400 mb-1">Priority</label>
          <select [(ngModel)]="localFilters.priority" (ngModelChange)="emit()"
            class="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all">
            <option value="all">All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-400 mb-1">Category</label>
          <select [(ngModel)]="localFilters.category" (ngModelChange)="emit()"
            class="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all">
            <option value="all">All</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="shopping">Shopping</option>
            <option value="health">Health</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-400 mb-1">Sort By</label>
          <select [(ngModel)]="localSort" (ngModelChange)="sortChange.emit($event)"
            class="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all">
            <option value="createdAt">Created</option>
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>
    </div>
  `
})
export class FilterBarComponent {
  @Input() set filters(val: FilterState) {
    this.localFilters = { ...val };
    this.localSearch = val.search;
  }
  @Input() set sortBy(val: SortOption) {
    this.localSort = val;
  }
  @Output() filterChange = new EventEmitter<FilterState>();
  @Output() sortChange = new EventEmitter<SortOption>();

  localFilters: FilterState = { search: '', priority: 'all', category: 'all', status: 'all' };
  localSearch = '';
  localSort: SortOption = 'createdAt';
  showFilters = false;

  onSearchChange(val: string) {
    this.localFilters.search = val;
    this.emit();
  }

  emit() {
    this.filterChange.emit({ ...this.localFilters });
  }
}