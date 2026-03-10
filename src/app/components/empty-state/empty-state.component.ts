import { Component } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="text-center py-20">
      <div class="inline-flex items-center justify-center w-24 h-24 bg-cyan-500/10 rounded-full mb-6 border-2 border-cyan-500/30">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 class="text-2xl font-bold text-white mb-2">No tasks yet</h3>
      <p class="text-slate-400 text-lg">Get started by creating your first task and stay organized!</p>
    </div>
  `
})
export class EmptyStateComponent {}
