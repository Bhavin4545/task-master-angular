# Task Master — Angular

A feature-complete Task Manager app converted from React to Angular 17 with standalone components and signals.

## Tech Stack

- **Angular 17** — Standalone components, Signals, computed state
- **Tailwind CSS 3** — Utility-first dark-theme styling
- **TypeScript** — Strict mode
- **LocalStorage** — Persistent task data

## Features

- ✅ Add / Edit / Delete tasks
- ✅ Toggle complete/incomplete
- ✅ Priority levels (Low / Medium / High) with color coding
- ✅ Categories (Work, Personal, Shopping, Health, Other)
- ✅ Due dates with overdue detection
- ✅ Subtasks (nested checklist)
- ✅ Search, filter by status/priority/category
- ✅ Sort by created date, due date, or priority
- ✅ Progress bar summary
- ✅ Confirm dialog before delete
- ✅ Form validation (empty title, past due date)
- ✅ Persists to localStorage

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── task-card/         # Individual task card
│   │   ├── task-form/         # Create/Edit modal form
│   │   ├── filter-bar/        # Search + filter controls
│   │   ├── progress-summary/  # Progress bar widget
│   │   ├── confirm-dialog/    # Delete confirmation modal
│   │   └── empty-state/       # No tasks placeholder
│   ├── models/
│   │   └── task.model.ts      # TypeScript interfaces + constants
│   ├── services/
│   │   └── task.service.ts    # State management with Signals
│   └── app.component.ts       # Root component
├── styles.css                 # Tailwind imports
├── index.html
└── main.ts
```

## Angular Concepts Used

| Concept | Where Used |
|---|---|
| Standalone Components | All components |
| Signals (`signal`, `computed`) | TaskService state management |
| `inject()` | AppComponent → TaskService |
| `@Input` / `@Output` + `EventEmitter` | Component communication |
| `ngModel` (FormsModule) | Form two-way binding |
| `*ngFor`, `*ngIf` | Structural directives |
| `[class]` binding | Dynamic Tailwind classes |
| Pipes (`uppercase`, `titlecase`, `date`) | Template formatting |

## Setup & Run

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:4200)
npm start

# Production build
npm run build
```

> Requires Node.js 18+ and npm 9+
