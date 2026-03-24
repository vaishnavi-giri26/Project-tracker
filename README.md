Project Tracker UI

Overview

This project is a frontend project tracker application built using React and TypeScript. The goal was to display the same set of task data in multiple views and handle interactions like sorting and view switching.

The application supports three views: Kanban board, List view, and Timeline view. All views use the same dataset without re-fetching.

---

Features

Kanban Board

The Kanban view shows tasks grouped into four columns: To Do, In Progress, Review, and Done. Each column displays the number of tasks it contains. Tasks are shown as cards with basic information like title, assignee, priority, and due date. Each column is scrollable when there are many tasks.

List View

The List view displays all tasks in a table format. It supports sorting by title, priority, and due date. Clicking on a column header toggles the sorting order. Only one column can be sorted at a time.

Timeline View

The Timeline view provides a simple horizontal representation of tasks. Each task is shown as a bar along a row with its due date. This gives a basic idea of how tasks are spread over time.

---

Data Handling

A custom data generator is used to create 500 tasks. Each task has randomly assigned:

- status
- priority
- assignee
- due date
- optional start date

This helps simulate a real-world dataset and test performance with larger data.

---

Tech Stack

- React (with TypeScript)
- Tailwind CSS
- Vite

---

State Management

React's useState hook is used to manage the current active view (Kanban, List, Timeline). The same dataset is shared across all views.

---

Performance Considerations

To keep the UI responsive:

- Only a subset of tasks is rendered in the timeline view
- Sorting is done on a copied array instead of modifying the original data
- Tasks are filtered efficiently for the Kanban columns

---

Setup Instructions

Run the following commands:

npm install
npm run dev

---

Future Improvements

If more time was available, I would add:

- Custom drag-and-drop functionality for the Kanban board
- Virtual scrolling for handling very large datasets
- Filters with URL state synchronization
- More accurate timeline positioning based on actual dates  