# CipherStudio Design Guidelines

## Design Approach: Design System + Industry Reference

**Selected Approach**: Hybrid approach combining modern design system principles with IDE industry standards

**Primary References**: VS Code, CodeSandbox, StackBlitz, Monaco Editor ecosystem

**Justification**: CipherStudio is a utility-focused developer tool where efficiency, clarity, and familiarity are paramount. Developers expect consistent, professional interfaces that prioritize function over decorative elements.

---

## Core Design Principles

1. **Code-First Design**: The code editor is the hero - everything else supports it
2. **Information Density**: Maximize usable space without clutter
3. **Developer Familiarity**: Use established IDE patterns for zero learning curve
4. **Dark Mode Native**: Design for dark mode first, light mode secondary
5. **Distraction-Free**: Minimal animations, clear hierarchy, purposeful UI elements

---

## Color Palette

### Dark Mode (Primary)
- **Background**: 
  - App background: 220 13% 9% (deep slate)
  - Editor background: 220 13% 11%
  - Panel background: 220 13% 13%
  - Sidebar background: 220 13% 16%
  
- **Text**:
  - Primary: 220 13% 91%
  - Secondary: 220 9% 66%
  - Muted: 220 9% 46%

- **Accent/Brand**: 217 91% 60% (vibrant blue for CTAs, active states)

- **Borders**: 220 13% 20% (subtle panel separators)

- **Status Colors**:
  - Success: 142 76% 36% (file saved)
  - Error: 0 72% 51% (syntax errors)
  - Warning: 38 92% 50% (unsaved changes)

### Light Mode (Secondary)
- Background: 220 13% 97%
- Editor background: 0 0% 100%
- Text primary: 220 13% 18%
- Borders: 220 13% 85%

---

## Typography

**Font Stack**:
- **Code/Editor**: 'Fira Code', 'Consolas', 'Monaco', monospace
- **UI Elements**: 'Inter', -apple-system, system-ui, sans-serif

**Scale**:
- File names: text-sm (14px)
- Editor content: text-base (16px) - configurable
- Panel titles: text-xs font-semibold uppercase tracking-wide
- Buttons/Actions: text-sm font-medium

**Code Editor Settings**:
- Default font size: 14px
- Line height: 1.6
- Letter spacing: normal
- Font weight: 400

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 1, 2, 3, 4, 6, 8 for consistent spacing
- Tight spacing: p-1, p-2 (icon buttons, inline elements)
- Standard spacing: p-3, p-4 (panel padding, list items)
- Generous spacing: p-6, p-8 (section separation)

**Grid Structure**: Three-panel layout with resizable dividers
- File Explorer: 250px default width (min: 200px, max: 400px)
- Code Editor: Flexible (takes remaining space)
- Live Preview: 45% of viewport width (min: 400px) - toggleable

**Component Spacing**:
- File list items: py-1.5 px-3
- Panel headers: py-3 px-4
- Toolbar items: gap-2
- Button groups: gap-1

---

## Component Library

### File Explorer Sidebar
- **Background**: Darker than main editor (220 13% 16%)
- **File Items**: 
  - Hover: bg-opacity-80 with 220 13% 20%
  - Active: 217 91% 60% (accent blue) left border (3px) + subtle background
  - Icon + filename layout with gap-2
- **File Icons**: Use VS Code-style file type icons (folder, jsx, css, etc.)
- **Actions**: Context menu on right-click, inline icons on hover
- **New File Button**: Fixed at bottom or top with subtle border separator

### Code Editor Panel
- **Integration**: Monaco Editor with VS Code dark theme
- **Tab Bar**: 
  - Background: 220 13% 13%
  - Active tab: 220 13% 16% with bottom border (2px accent blue)
  - Close button: visible on hover
  - Unsaved indicator: orange dot
- **Status Bar**: Bottom strip showing line/column, language, file size

### Live Preview Panel
- **Header**: 
  - "Live Preview" label + refresh button + open in new tab icon
  - Background: 220 13% 13%
  - Height: h-10
- **Preview Area**: 
  - White background for React output
  - Iframe container with proper isolation
  - Loading state: centered spinner with "Compiling..." text
- **Error Display**: Red banner with error message when compilation fails

### Top Toolbar
- **Background**: 220 13% 13%
- **Height**: h-14
- **Content**: 
  - Left: Logo/Project name
  - Center: Save button (primary), Load button (outline)
  - Right: Theme toggle, settings icon
- **Buttons**: 
  - Primary (Save): bg-accent (blue) with white text, rounded-md px-4 py-2
  - Outline: border-accent text-accent hover:bg-accent/10

### Modals/Dialogs
- **Overlay**: bg-black/50 backdrop-blur-sm
- **Content**: 
  - Background: 220 13% 16%
  - Border: 1px 220 13% 25%
  - Rounded: rounded-lg
  - Max width: max-w-md
- **Actions**: Right-aligned with gap-2

### Buttons
- **Primary**: bg-accent text-white rounded-md hover:bg-accent/90
- **Secondary**: bg-220 13% 20% text-white rounded-md hover:bg-220 13% 25%
- **Outline**: border-accent text-accent rounded-md hover:bg-accent/10
- **Icon Only**: p-2 rounded hover:bg-white/5 (for toolbar actions)

### Form Inputs
- **Text Input**: 
  - Background: 220 13% 11%
  - Border: 1px 220 13% 25%
  - Focus: border-accent ring-1 ring-accent/20
  - Rounded: rounded-md
  - Padding: px-3 py-2

### Resizable Dividers
- **Width**: 4px (interactive area: 12px with padding)
- **Color**: 220 13% 20%
- **Hover**: 217 91% 60% (accent blue)
- **Cursor**: col-resize or row-resize

---

## Interaction Patterns

### File Operations
- **Create File**: Show inline input in file tree OR modal dialog
- **Delete**: Confirm with subtle modal (not aggressive alert)
- **Rename**: Inline editing with Enter to confirm, Escape to cancel
- **Select**: Single click to open, visual feedback with accent border

### Code Editing
- **Auto-save**: Indicator in tab (dot) + toast notification on save
- **Syntax Highlighting**: Monaco's built-in React/JSX theme
- **Shortcuts**: Display keyboard shortcuts in tooltip on hover (Ctrl+S to save)

### Preview Updates
- **Debounced Refresh**: 500ms after typing stops
- **Error Handling**: Show compilation errors inline in preview panel
- **Manual Refresh**: Icon button in preview header

---

## Responsive Behavior

**Desktop (≥1024px)**: Full three-panel layout
**Tablet (768px - 1023px)**: 
- Collapsible sidebar (icon to toggle)
- Editor + Preview in 50/50 split
**Mobile (< 768px)**: 
- Stack panels vertically
- Tabs to switch between Editor/Preview
- Drawer for file explorer

---

## Animations

**Minimal & Purposeful**:
- File tree expand/collapse: 150ms ease
- Panel resize: No animation (smooth drag)
- Modal appearance: 200ms fade + scale (0.95 to 1)
- Toast notifications: Slide in from top-right
- **NO**: Editor typing effects, preview transitions, decorative animations

---

## Accessibility

- Keyboard navigation: Tab through all interactive elements
- Resizable panels: Keyboard controls (arrows) in addition to drag
- High contrast mode support
- Screen reader labels on icon-only buttons
- Focus indicators: 2px accent blue ring with offset

---

## Images

**No hero images required** - This is a functional tool, not marketing.

**Optional Icons**:
- Logo: Simple geometric icon (code brackets or terminal symbol) in top-left
- File type icons: Use VS Code icon pack or similar developer-familiar set
- Empty states: Minimalist illustration when no files exist ("Create your first file")

---

## Special Considerations

- **Loading States**: Skeleton loaders for initial project load, spinner for preview compilation
- **Empty States**: Clear instructions ("No files yet. Click + to create one")
- **Keyboard Shortcuts**: Always visible in tooltips, optional shortcuts panel (Ctrl+K)
- **Project Management**: Simple modal for save/load with projectId input
- **Performance**: Prioritize editor responsiveness over visual flourishes