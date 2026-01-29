# Termux Tutorial & Tools App - Design Guidelines

## Brand Identity

**Purpose**: Empower Termux beginners to master command-line tools through structured tutorials and a curated tools library with installation scripts.

**Aesthetic Direction**: Developer-focused brutalist minimal with terminal-inspired accents. Clean hierarchy, maximum readability, technical sophistication without intimidation. Think "dark mode terminal meets modern Android material."

**Memorable Element**: Custom monospace code snippets with syntax highlighting and one-tap copy functionality throughout the app.

## Navigation Architecture

**Root Navigation**: Bottom Navigation (4 tabs)
- **Tutorials** (home) - Browse learning paths
- **Tools** - Searchable library of installable tools
- **Saved** - Bookmarked tutorials and tools
- **Profile** - Settings, preferences, progress tracking

**No Authentication Required** (local-first app with SQLite storage)
- Profile screen includes customizable avatar, display name, app theme preference
- Optional sync feature for future expansion

## Screen-by-Screen Specifications

### 1. Tutorials Screen (Home)
- **Purpose**: Browse and start tutorials by category
- **Header**: Transparent, title "Tutorials", search icon (right)
- **Layout**: 
  - Scrollable content
  - Top: Progress overview card (completed tutorials count)
  - Category cards grid: Basics, Networking, Package Management, File System, Advanced
  - "Continue Learning" section below if user has in-progress tutorials
- **Safe Area**: Top = headerHeight + 24dp, Bottom = tabBarHeight + 24dp
- **Empty State**: None (categories always visible)

### 2. Tutorial Detail Screen (Modal Stack)
- **Purpose**: Step-by-step tutorial with executable commands
- **Header**: Default with back button, bookmark icon (right)
- **Layout**:
  - Scrollable content
  - Tutorial title, difficulty badge, estimated time
  - Sequential steps with numbered headers
  - Code blocks (monospace font, copy button, background: surface variant)
  - "Try It" button after each command
  - Progress indicator at bottom
- **Safe Area**: Top = 24dp, Bottom = insets.bottom + 80dp (space for floating "Next Step" button)
- **Floating Element**: "Next Step" button (56dp height, 16dp from edges, subtle shadow)

### 3. Tools Library Screen
- **Purpose**: Search and install Termux tools
- **Header**: Transparent, title "Tools", filter icon (right)
- **Layout**:
  - Search bar (persistent below header)
  - Scrollable list of tool cards
  - Each card: Tool name, description, category tag, install button
- **Safe Area**: Top = headerHeight + 56dp (search bar) + 24dp, Bottom = tabBarHeight + 24dp
- **Empty State**: "No tools match your search" with search.png illustration

### 4. Tool Detail Screen (Modal Stack)
- **Purpose**: View tool info and installation script
- **Header**: Default with back button, bookmark icon (right)
- **Layout**:
  - Scrollable content
  - Tool icon, name, category
  - Description
  - Installation command (copyable code block)
  - Usage examples section
  - "Install Now" primary button
- **Safe Area**: Top = 24dp, Bottom = insets.bottom + 24dp

### 5. Saved Screen
- **Purpose**: Quick access to bookmarked content
- **Header**: Transparent, title "Saved"
- **Layout**:
  - Tabs: Tutorials, Tools
  - Scrollable list of saved items
- **Safe Area**: Top = headerHeight + 24dp, Bottom = tabBarHeight + 24dp
- **Empty State**: "No saved items yet" with bookmark.png illustration

### 6. Profile Screen
- **Purpose**: Manage preferences and view learning progress
- **Header**: Transparent, title "Profile"
- **Layout**:
  - Scrollable content
  - Avatar + display name (editable)
  - Stats cards: tutorials completed, tools installed, streak
  - Settings section: Theme (Dark/Light/Auto), Text size, Notifications
- **Safe Area**: Top = headerHeight + 24dp, Bottom = tabBarHeight + 24dp

## Color Palette (Material Design 3 - Dark Theme Default)

**Primary**: #4CAF50 (Terminal green)
**On Primary**: #000000
**Secondary**: #03DAC6 (Cyan accent)
**Background**: #121212
**Surface**: #1E1E1E
**Surface Variant**: #2C2C2C (for code blocks)
**On Background**: #E0E0E0
**On Surface**: #FFFFFF
**Error**: #CF6679
**Success**: #4CAF50

## Typography

**Font Family**: Roboto (Material default) for UI, Roboto Mono for code
**Type Scale**:
- Display: 32sp, Medium
- Headline: 24sp, Medium
- Title: 20sp, Medium
- Body: 16sp, Regular
- Label: 14sp, Medium
- Code: 14sp, Roboto Mono Regular

## Visual Design

- Use Material 3 elevated cards with 8dp corner radius
- Code blocks: 4dp corner radius, Surface Variant background
- Icons: Material Icons from @expo/vector-icons
- Copy button on code blocks: Small icon button with ripple effect
- Install buttons: Filled tonal button style
- All touchable elements: Material ripple effect (StateLayerOpacity)

## Assets to Generate

1. **icon.png** - App icon featuring terminal prompt symbol (>) in terminal green
2. **splash-icon.png** - Same as app icon
3. **avatar-default.png** - Circular avatar with terminal symbol, used in Profile screen
4. **empty-saved.png** - Minimalist illustration of empty bookmark folder, used in Saved screen when no items
5. **empty-search.png** - Magnifying glass with "no results" aesthetic, used in Tools screen when search returns nothing
6. **tutorial-complete.png** - Success checkmark illustration, shown when tutorial is completed