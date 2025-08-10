# Build a macOS Shortcut Viewer Application

Create a desktop application for macOS that displays keyboard shortcuts in an overlay window, similar to how Spotlight appears when you press Cmd+Space, but for showing contextual shortcuts.

## Core Requirements

**Window Behavior:**
- Appears instantly when Cmd+/ is pressed (system-wide)
- Shows as frameless overlay window above all other applications
- Hides when Escape is pressed or window loses focus
- Never appears in Dock or Alt+Tab switcher
- Centers on screen with blur/transparency effects

**Functionality:**
- Detects currently active application (Finder, Chrome, VS Code, etc.)
- Shows relevant shortcuts for that application
- Displays system-wide shortcuts (Cmd+C, Cmd+V, etc.)
- Includes real-time search/filter as you type
- Keyboard navigation through results

**Visual Design:**
- Dark theme with neovim/terminal aesthetics
- Monospace font for shortcuts, clean sans-serif for descriptions
- Syntax highlighting for key combinations
- Clean, minimal layout with clear hierarchy
- Smooth show/hide animations

## Technical Stack

**Use Electron framework with:**
- Node.js for main process (system integration)
- HTML/CSS/JavaScript for UI (renderer process)
- Global shortcut detection libraries
- AppleScript for active application detection

## Data Structure

Create a JSON database of shortcuts organized by:
- System-wide shortcuts (work everywhere)
- Application-specific shortcuts
- Categories (editing, navigation, window management)
- Searchable descriptions and keywords

Example shortcut entry:
```json
{
  "keys": "Cmd+Shift+N",
  "description": "Create new incognito window",
  "app": "Google Chrome",
  "category": "window"
}
```

## Implementation Steps

1. **Setup Electron project** with main/renderer processes
2. **Register global shortcut** (Cmd+/) that works system-wide
3. **Create overlay window** (frameless, always-on-top, transparent)
4. **Implement app detection** using AppleScript to get active application
5. **Build shortcut database** with common macOS and app shortcuts
6. **Create search interface** with filtering and keyboard navigation
7. **Style with dark theme** mimicking terminal/neovim aesthetics
8. **Add animations** for smooth show/hide transitions
9. **Handle permissions** (accessibility access for global shortcuts)
10. **Package for distribution** as .dmg or auto-updating app

## Key Technical Challenges

- **Global shortcuts require accessibility permissions** - handle gracefully
- **Instant response time** - pre-load data and optimize rendering  
- **Active app detection** - use AppleScript or native APIs reliably
- **Shortcut conflicts** - choose non-conflicting trigger keys
- **Window management** - proper focus handling and positioning

## Expected Output

A native-feeling macOS application that:
- Responds instantly to Cmd+/ anywhere on the system
- Shows a beautiful dark overlay with relevant shortcuts
- Feels like it belongs in the macOS ecosystem
- Helps users discover and remember keyboard shortcuts
- Can be easily distributed and updated

## Nice-to-Have Features

- User customization of shortcuts and appearance
- Learning suggestions based on mouse usage
- Export shortcuts as cheat sheets
- Plugin system for additional applications
- Usage statistics and efficiency metrics

Build this as a production-ready application with clean code, error handling, and professional polish. Focus on performance and user experience over feature complexity.
