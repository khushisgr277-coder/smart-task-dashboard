# Smart Task Management Dashboard

A professional-grade, client-side task management application built with React and Vite. This system provides a comprehensive Kanban-style interface for organizing workflows, featuring real-time data synchronization and advanced filtering capabilities.

## Overview

The Smart Task Management Dashboard is designed to streamline project organization through an intuitive Kanban interface. It enables users to manage complex task cycles with ease, providing a centralized platform for tracking progress from inception to completion. The application leverages modern web technologies to ensure a responsive, high-performance experience without the need for a complex backend infrastructure.

## Key Features

- **Kanban Workflow Management**: Advanced board layout for tracking tasks across multiple stages of development.
- **Dynamic Task Operations**: Complete CRUD (Create, Read, Update, Delete) functionality with dedicated form validation and state management.
- **Intelligent Filtering and Search**: Multi-criteria filtering by status and priority combined with real-time text-based search.
- **Dashboard Analytics**: Integrated summary panel providing immediate insights into project metrics and completion rates.
- **Client-Side Persistence**: Robust data management using the browser Storage API to ensure data continuity across sessions.
- **Responsive Architecture**: Fully optimized layout transitions for mobile, tablet, and desktop display environments.
- **Accessibility and UX**: Keyboard navigation support, modal-driven confirmations, and systematic feedback via toast notifications.

## Tech Stack

- **React 19**: Frontend library for building component-based user interfaces.
- **Vite 7**: High-performance build tool and development server.
- **JavaScript (ES6+)**: Core application logic and state manipulation.
- **CSS3**: Advanced styling implementation using Flexbox, Grid, and Custom Properties.
- **Web Storage API**: Persistent local data management.
- **ESLint**: Static code analysis for maintaining high-quality standards.

## Project Structure

```text
smart-task-dashboard/
├── public/                # Static assets and public resources
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── DashboardSummary.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── Header.jsx
│   │   ├── KanbanBoard.jsx
│   │   ├── Modal.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskForm.jsx
│   │   └── Toast.jsx
│   ├── utils/             # Utility functions and storage helpers
│   ├── App.jsx            # Main application component and state entry point
│   ├── App.css            # Component and layout styling
│   ├── index.css          # Global design tokens and base styles
│   └── main.jsx           # React application entry point
├── .gitignore             # Git exclusion rules
├── LICENSE                # MIT License documentation
├── package.json           # Project dependencies and script configurations
├── vite.config.js         # Vite environment configuration
└── README.md              # Project documentation
```

## Installation Instructions

### Prerequisites

- Node.js (v18.0.0 or higher)
- npm (Node Package Manager)

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/khushisgr277-coder/smart-task-dashboard.git
   ```

2. Navigate to the project directory:
   ```bash
   cd smart-task-dashboard
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Launch the development server:
   ```bash
   npm run dev
   ```

The application will be accessible at `http://localhost:5173`.

## Usage Instructions

1. **Task Creation**: Utilize the task form component to define new objectives with specific headers, priority levels, and deadlines.
2. **Column Migration**: Update task status via the status selection menu on each card to move items across the Kanban board.
3. **Data Refinement**: Apply priority or status filters to isolate specific datasets, or use the search bar for granular task location.
4. **Maintenance**: Edit existing tasks using the update interface or remove obsolete items via the secure deletion workflow.
5. **Monitoring**: Review the dashboard summary for a high-level overview of task distribution and progress.

## Future Enhancements

- **Drag-and-Drop Interface**: Implementation of native drag-and-drop support for more fluid column transitions.
- **Backend Integration**: Migration to a distributed database system for multi-user synchronization and authentication.
- **Subtask Hierarchy**: Support for nested task structures and checklist-driven progress tracking.
- **Theming System**: Implementation of a persistent dark/light mode toggle with system-level detection.
- **Export Capabilities**: Data portability features for exporting project states into JSON or CSV formats.
- **Desktop Notifications**: Integration with the Browser Notification API for due-date alerts.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
