// Shortcuts database organized by application and category
const shortcutsDB = {
  // System-wide shortcuts that work everywhere
  "System": {
    "general": [
      { keys: "⌘C", description: "Copy", category: "editing" },
      { keys: "⌘V", description: "Paste", category: "editing" },
      { keys: "⌘X", description: "Cut", category: "editing" },
      { keys: "⌘Z", description: "Undo", category: "editing" },
      { keys: "⌘⇧Z", description: "Redo", category: "editing" },
      { keys: "⌘A", description: "Select All", category: "editing" },
      { keys: "⌘S", description: "Save", category: "file" },
      { keys: "⌘O", description: "Open", category: "file" },
      { keys: "⌘N", description: "New", category: "file" },
      { keys: "⌘W", description: "Close Window", category: "window" },
      { keys: "⌘Q", description: "Quit Application", category: "window" },
      { keys: "⌘M", description: "Minimize Window", category: "window" },
      { keys: "⌘H", description: "Hide Application", category: "window" },
      { keys: "⌘⌥H", description: "Hide Others", category: "window" },
      { keys: "⌘Tab", description: "Switch Between Apps", category: "navigation" },
      { keys: "⌘`", description: "Switch Between Windows", category: "navigation" },
      { keys: "⌘Space", description: "Spotlight Search", category: "system" },
      { keys: "⌘⇧3", description: "Screenshot", category: "system" },
      { keys: "⌘⇧4", description: "Screenshot Selection", category: "system" },
      { keys: "⌘⇧5", description: "Screenshot Options", category: "system" }
    ]
  },

  // Finder shortcuts
  "Finder": {
    "navigation": [
      { keys: "⌘↑", description: "Go to Parent Folder", category: "navigation" },
      { keys: "⌘↓", description: "Open Selected Item", category: "navigation" },
      { keys: "⌘[", description: "Go Back", category: "navigation" },
      { keys: "⌘]", description: "Go Forward", category: "navigation" },
      { keys: "⌘⇧G", description: "Go to Folder", category: "navigation" },
      { keys: "⌘⇧H", description: "Go to Home", category: "navigation" },
      { keys: "⌘⇧D", description: "Go to Desktop", category: "navigation" },
      { keys: "⌘⇧A", description: "Go to Applications", category: "navigation" },
      { keys: "⌘⇧U", description: "Go to Utilities", category: "navigation" }
    ],
    "file_operations": [
      { keys: "⌘D", description: "Duplicate", category: "file" },
      { keys: "⌘Delete", description: "Move to Trash", category: "file" },
      { keys: "⌘⇧Delete", description: "Empty Trash", category: "file" },
      { keys: "⌘I", description: "Get Info", category: "file" },
      { keys: "⌘R", description: "Show Original", category: "file" },
      { keys: "⌘⌥V", description: "Move Here", category: "file" },
      { keys: "⌘L", description: "Make Alias", category: "file" }
    ],
    "view": [
      { keys: "⌘1", description: "Icon View", category: "view" },
      { keys: "⌘2", description: "List View", category: "view" },
      { keys: "⌘3", description: "Column View", category: "view" },
      { keys: "⌘4", description: "Gallery View", category: "view" },
      { keys: "⌘J", description: "View Options", category: "view" }
    ]
  },

  // Google Chrome shortcuts
  "Google Chrome": {
    "tabs": [
      { keys: "⌘T", description: "New Tab", category: "tab" },
      { keys: "⌘⇧T", description: "Reopen Closed Tab", category: "tab" },
      { keys: "⌘W", description: "Close Tab", category: "tab" },
      { keys: "⌘⇧W", description: "Close Window", category: "tab" },
      { keys: "⌘⌥→", description: "Next Tab", category: "tab" },
      { keys: "⌘⌥←", description: "Previous Tab", category: "tab" },
      { keys: "⌘1-9", description: "Go to Tab 1-9", category: "tab" },
      { keys: "⌘9", description: "Go to Last Tab", category: "tab" }
    ],
    "navigation": [
      { keys: "⌘R", description: "Reload Page", category: "navigation" },
      { keys: "⌘⇧R", description: "Hard Reload", category: "navigation" },
      { keys: "⌘←", description: "Back", category: "navigation" },
      { keys: "⌘→", description: "Forward", category: "navigation" },
      { keys: "⌘L", description: "Focus Address Bar", category: "navigation" },
      { keys: "⌘D", description: "Bookmark Page", category: "navigation" },
      { keys: "⌘⇧D", description: "Bookmark All Tabs", category: "navigation" }
    ],
    "tools": [
      { keys: "⌘F", description: "Find in Page", category: "search" },
      { keys: "⌘G", description: "Find Next", category: "search" },
      { keys: "⌘⇧G", description: "Find Previous", category: "search" },
      { keys: "⌘⌥I", description: "Developer Tools", category: "development" },
      { keys: "⌘⇧N", description: "New Incognito Window", category: "window" },
      { keys: "⌘⇧Delete", description: "Clear Browsing Data", category: "privacy" }
    ]
  },

  // Visual Studio Code shortcuts
  "Code": {
    "editing": [
      { keys: "⌘/", description: "Toggle Comment", category: "editing" },
      { keys: "⌘⇧K", description: "Delete Line", category: "editing" },
      { keys: "⌘⇧↓", description: "Copy Line Down", category: "editing" },
      { keys: "⌘⇧↑", description: "Copy Line Up", category: "editing" },
      { keys: "⌘⌥↓", description: "Move Line Down", category: "editing" },
      { keys: "⌘⌥↑", description: "Move Line Up", category: "editing" },
      { keys: "⌘⇧L", description: "Select All Occurrences", category: "selection" },
      { keys: "⌘D", description: "Select Next Occurrence", category: "selection" }
    ],
    "navigation": [
      { keys: "⌘P", description: "Quick Open File", category: "navigation" },
      { keys: "⌘⇧P", description: "Command Palette", category: "navigation" },
      { keys: "⌘⇧O", description: "Go to Symbol", category: "navigation" },
      { keys: "⌘G", description: "Go to Line", category: "navigation" },
      { keys: "F12", description: "Go to Definition", category: "navigation" },
      { keys: "⌘⌥←", description: "Go Back", category: "navigation" },
      { keys: "⌘⌥→", description: "Go Forward", category: "navigation" }
    ],
    "panels": [
      { keys: "⌘B", description: "Toggle Sidebar", category: "view" },
      { keys: "⌘J", description: "Toggle Panel", category: "view" },
      { keys: "⌘`", description: "Toggle Terminal", category: "view" },
      { keys: "⌘⇧E", description: "Explorer", category: "view" },
      { keys: "⌘⇧F", description: "Search", category: "view" },
      { keys: "⌘⇧G", description: "Source Control", category: "view" },
      { keys: "⌘⇧D", description: "Debug", category: "view" },
      { keys: "⌘⇧X", description: "Extensions", category: "view" }
    ]
  },

  // Terminal shortcuts
  "Terminal": {
    "navigation": [
      { keys: "⌘T", description: "New Tab", category: "tab" },
      { keys: "⌘W", description: "Close Tab", category: "tab" },
      { keys: "⌘⇧[", description: "Previous Tab", category: "tab" },
      { keys: "⌘⇧]", description: "Next Tab", category: "tab" },
      { keys: "⌘N", description: "New Window", category: "window" },
      { keys: "⌘K", description: "Clear Screen", category: "editing" }
    ],
    "text": [
      { keys: "^A", description: "Beginning of Line", category: "navigation" },
      { keys: "^E", description: "End of Line", category: "navigation" },
      { keys: "^W", description: "Delete Word Backward", category: "editing" },
      { keys: "^U", description: "Delete Line", category: "editing" },
      { keys: "^K", description: "Delete to End", category: "editing" },
      { keys: "^C", description: "Cancel Command", category: "control" },
      { keys: "^Z", description: "Suspend Process", category: "control" },
      { keys: "^R", description: "Search History", category: "search" }
    ]
  }
};

// Helper function to get shortcuts for a specific app
function getShortcutsForApp(appName) {
  // Normalize app name (remove version numbers, etc.)
  const normalizedName = normalizeAppName(appName);
  
  // Always include system shortcuts
  let shortcuts = [...shortcutsDB.System.general];
  
  // Add app-specific shortcuts if available
  if (shortcutsDB[normalizedName]) {
    Object.values(shortcutsDB[normalizedName]).forEach(categoryShortcuts => {
      shortcuts = shortcuts.concat(categoryShortcuts);
    });
  }
  
  return shortcuts;
}

// Normalize application names to match our database keys
function normalizeAppName(appName) {
  const appMappings = {
    'Google Chrome': 'Google Chrome',
    'Chrome': 'Google Chrome',
    'Visual Studio Code': 'Code',
    'Code': 'Code',
    'Terminal': 'Terminal',
    'Finder': 'Finder'
  };
  
  return appMappings[appName] || 'System';
}

// Search function for filtering shortcuts
function searchShortcuts(shortcuts, query) {
  if (!query || query.trim() === '') {
    return shortcuts;
  }
  
  const lowerQuery = query.toLowerCase();
  
  return shortcuts.filter(shortcut => {
    return shortcut.description.toLowerCase().includes(lowerQuery) ||
           shortcut.keys.toLowerCase().includes(lowerQuery) ||
           shortcut.category.toLowerCase().includes(lowerQuery);
  });
}

// Export for use in renderer
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    shortcutsDB,
    getShortcutsForApp,
    searchShortcuts,
    normalizeAppName
  };
} 