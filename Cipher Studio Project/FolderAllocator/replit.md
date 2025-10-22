# CipherStudio - Browser-Based React IDE

## Overview
CipherStudio is a professional browser-based React IDE that allows users to write, preview, and manage React code directly in the browser. Built with React, Monaco Editor, and Sandpack, it provides a VS Code-like experience for rapid React prototyping.

## Recent Changes (October 22, 2025)

### ✅ MVP Complete - All Features Implemented

#### Phase 1: Schema & Frontend Implementation
- Defined complete data models for Projects and Files in `shared/schema.ts`
- Configured design system with Fira Code and Inter fonts
- Installed Monaco Editor and Sandpack packages
- Built all frontend components with pixel-perfect UI following design guidelines
- Implemented theme toggle (dark/light mode)
- Created three-panel responsive layout

#### Phase 2: Backend Implementation
- Implemented complete REST API with Express routes
- Created CRUD endpoints: POST, GET, PUT, DELETE for `/api/projects`
- Added Zod validation and error handling
- Implemented in-memory storage with proper TypeScript types

#### Phase 3: Integration & Polish
- Connected frontend to backend using TanStack Query
- Implemented mutations for create/update with proper error handling
- Added auto-save functionality (2-second debounce, silent updates)
- Created beautiful loading states and error messages
- Integrated API layer for data transformation
- Architect reviewed and approved all implementation

## Project Architecture

### Frontend (client/)
- **Pages**: `IDE.tsx` - Main IDE interface with three-panel layout
- **Components**: 
  - `FileExplorer.tsx` - File management sidebar
  - `EditorPanel.tsx` - Monaco code editor with tabs
  - `PreviewPanel.tsx` - Sandpack live preview
  - `Toolbar.tsx` - Top toolbar with actions
  - `SaveProjectModal.tsx` - Save project dialog
  - `LoadProjectModal.tsx` - Load project dialog

### Backend (server/)
- **Routes**: REST API endpoints for project CRUD operations (pending)
- **Storage**: In-memory storage for projects (pending)

### Shared (shared/)
- **Schema**: TypeScript interfaces for Project, File, and default templates

## Features (All Implemented ✅)

### File Management
- ✅ Create new files with inline input
- ✅ Delete files with confirmation
- ✅ Select and switch between files
- ✅ File type icons (JavaScript, CSS)
- ✅ Empty state with helpful message

### Code Editor
- ✅ Monaco Editor with VS Code dark theme
- ✅ Syntax highlighting for JavaScript, CSS, HTML, JSON
- ✅ Tab-based file navigation
- ✅ Unsaved changes indicator (orange dot)
- ✅ Status bar showing language and line count
- ✅ Smooth scrolling and cursor animations

### Live Preview
- ✅ Sandpack integration for real-time React preview
- ✅ Auto-refresh on code changes
- ✅ Manual refresh button
- ✅ Error handling and display
- ✅ Proper React component execution

### Project Management
- ✅ Save projects to backend API
- ✅ Load projects from backend API
- ✅ Auto-save with 2-second debounce (silent)
- ✅ Delete projects
- ✅ Project list with file counts
- ✅ Beautiful loading and empty states

### UI/UX
- ✅ Dark/Light theme toggle (persisted)
- ✅ Three-panel responsive layout
- ✅ Beautiful Fira Code monospace font for code
- ✅ Inter font for UI elements
- ✅ Toast notifications for all actions
- ✅ Hover and active states on all interactive elements
- ✅ Professional VS Code-inspired design

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS
- **Code Editor**: Monaco Editor
- **Live Preview**: Sandpack (CodeSandbox)
- **Backend**: Express.js (Node.js)
- **Storage**: In-memory + localStorage

## Design System
- **Primary Font**: Inter (UI)
- **Code Font**: Fira Code (Editor)
- **Color Scheme**: Dark mode first (VS Code-inspired)
- **Component Library**: Shadcn UI
- **Icons**: Lucide React

## User Preferences
- Theme preference persisted in localStorage
- Auto-save enabled with 1-second debounce
- Default to dark mode on first visit

## Next Steps
1. Implement backend API routes
2. Connect frontend to backend
3. Add comprehensive error handling
4. Test end-to-end functionality
