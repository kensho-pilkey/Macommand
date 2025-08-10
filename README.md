# Shortcut Viewer

A beautiful, native macOS application that provides instant access to keyboard shortcuts for any application. Press `⌘/` anywhere on your system to see contextual shortcuts for the currently active app.

![Shortcut Viewer Demo](demo.gif)

## Features

🚀 **Instant Access**: Press `⌘/` anywhere on macOS to toggle the overlay
👻 **Contextual Shortcuts**: Automatically detects your current app and shows relevant shortcuts
🎨 **Beautiful Design**: Dark theme with neovim/terminal aesthetics and smooth animations
🔍 **Smart Search**: Real-time filtering with fuzzy search capabilities
⌨️ **Keyboard Navigation**: Full keyboard control with arrow keys and shortcuts
📋 **Copy Support**: Copy shortcuts or descriptions to clipboard instantly
🏃 **Performance**: Instant response time with optimized rendering
🔒 **Privacy**: All data processed locally, no network requests

## Supported Applications

- **System-wide shortcuts** (Copy, Paste, Screenshots, etc.)
- **Finder** (Navigation, file operations, view options)
- **Google Chrome** (Tabs, navigation, developer tools)
- **Visual Studio Code** (Editing, navigation, panels)
- **Terminal** (Navigation, text editing, process control)
- More applications can be easily added

## Installation

### Pre-built Binary (Recommended)
1. Download the latest `.dmg` file from [Releases](https://github.com/your-repo/shortcut-viewer/releases)
2. Open the `.dmg` file and drag the app to Applications
3. Run the app - it will start in the background
4. Grant accessibility permissions when prompted
5. Press `⌘/` to test

### Build from Source

#### Prerequisites
- Node.js 16+ and npm
- macOS 10.14+ for building
- Xcode Command Line Tools

#### Build Steps
```bash
# Clone the repository
git clone https://github.com/your-repo/shortcut-viewer.git
cd shortcut-viewer

# Install dependencies
npm install

# Run in development mode
npm start

# Build for production
npm run build

# Create distributable package
npm run dist
```

## Usage

### Basic Operation
1. **Toggle**: Press `⌘/` anywhere on macOS to show/hide
2. **Search**: Start typing to filter shortcuts
3. **Navigate**: Use `↑↓` arrow keys to select shortcuts
4. **Copy**: Press `Enter` to copy the shortcut, or `⌘C` to copy the description
5. **Close**: Press `Escape` or click outside the window

### Keyboard Shortcuts
- `⌘/` - Toggle the shortcut viewer
- `↑↓` - Navigate through shortcuts
- `Enter` - Copy selected shortcut to clipboard
- `⌘C` - Copy selected description to clipboard
- `Escape` - Hide the viewer
- `Any key` - Start searching (automatically focuses search box)

### Permissions Required
- **Accessibility**: Required for global hotkey detection
- **Screen Recording**: May be required for active app detection

## Configuration

The app automatically detects your active application and shows relevant shortcuts. The database includes:

- System-wide macOS shortcuts
- Application-specific shortcuts for popular apps
- Categories for better organization (editing, navigation, window management, etc.)

## Development

### Project Structure
```
shortcut-viewer/
├── src/
│   ├── main.js          # Electron main process
│   ├── preload.js       # IPC bridge
│   ├── renderer.js      # UI logic
│   ├── shortcuts-db.js  # Shortcuts database
│   ├── index.html       # Main window HTML
│   └── styles.css       # Dark theme styles
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

### Adding New Applications

To add shortcuts for a new application:

1. Open `src/shortcuts-db.js`
2. Add a new entry to the `shortcutsDB` object:

```javascript
"Your App Name": {
  "category_name": [
    { 
      keys: "⌘N", 
      description: "New Document", 
      category: "file" 
    },
    // ... more shortcuts
  ]
}
```

3. Update the `normalizeAppName` function to map app names
4. Test with your application

### Key Format
Use these symbols for keys:
- `⌘` - Command key
- `⇧` - Shift key  
- `⌥` - Option/Alt key
- `⌃` - Control key
- `↑↓←→` - Arrow keys
- `⏎` - Enter/Return
- `⎋` - Escape
- `⇥` - Tab

### Building for Distribution

```bash
# Install electron-builder
npm install --save-dev electron-builder

# Build for macOS
npm run build

# Create DMG installer
npm run dist
```

The built app will be in the `dist/` directory.

## Troubleshooting

**Global shortcut not working:**
- Check accessibility permissions in System Preferences → Security & Privacy → Privacy → Accessibility
- Make sure the app is running (check Activity Monitor)
- Try restarting the app

**App detection not working:**
- Grant Screen Recording permissions if prompted
- Some apps may not be detected properly - system shortcuts will still work

**Performance issues:**
- Restart the app
- Check for conflicting global shortcuts
- Ensure you're running the latest version

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Credits

- Built with [Electron](https://electronjs.org/)
- App detection via [active-win](https://github.com/sindresorhus/active-win)
- Inspired by macOS design principles and terminal aesthetics

---

**Made with ❤️ for keyboard shortcut enthusiasts** 