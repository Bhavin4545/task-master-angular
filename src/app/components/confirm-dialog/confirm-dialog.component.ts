import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="isOpen" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div class="bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-700">
        <h3 class="text-lg font-bold text-white mb-2">{{ title }}</h3>
        <p class="text-slate-400 mb-6">{{ message }}</p>
        <div class="flex justify-end gap-3">
          <button (click)="cancel.emit()"
            class="px-4 py-2 text-slate-300 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            Cancel
          </button>
          <button (click)="confirm.emit()"
            class="px-4 py-2 text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition-colors">
            Delete
          </button>
        </div>
      </div>
    </div>
  `
})
export class ConfirmDialogComponent {
  @Input() isOpen = false;
  @Input() title = '';
  @Input() message = '';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
