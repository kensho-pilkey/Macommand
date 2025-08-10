// Complete shortcuts database for macOS Sequoia 15.5 and applications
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
      { keys: "⌘P", description: "Print", category: "file" },
      { keys: "⌘W", description: "Close Window", category: "window" },
      { keys: "⌘Q", description: "Quit Application", category: "window" },
      { keys: "⌘M", description: "Minimize Window", category: "window" },
      { keys: "⌘H", description: "Hide Application", category: "window" },
      { keys: "⌥⌘H", description: "Hide Others", category: "window" },
      { keys: "⌥⌘W", description: "Close All Windows", category: "window" },
      { keys: "⌘T", description: "New Tab", category: "tab" },
      { keys: "⌘F", description: "Find", category: "search" },
      { keys: "⌘G", description: "Find Next", category: "search" },
      { keys: "⌘⇧G", description: "Find Previous", category: "search" },
      { keys: "⌘,", description: "Open Preferences", category: "system" }
    ],
    "navigation": [
      { keys: "⌘Tab", description: "Switch Between Apps", category: "navigation" },
      { keys: "⌘`", description: "Switch Between Windows", category: "navigation" },
      { keys: "⌘⇧`", description: "Switch to Previous Window", category: "navigation" },
      { keys: "⌥⌘`", description: "Move Focus to Window Drawer", category: "navigation" }
    ],
    "spotlight": [
      { keys: "⌘Space", description: "Spotlight Search", category: "search" },
      { keys: "⌘⌥Space", description: "Spotlight Search in Finder", category: "search" }
    ],
    "screenshots": [
      { keys: "⌘⇧3", description: "Screenshot Entire Screen", category: "capture" },
      { keys: "⌘⇧4", description: "Screenshot Selection", category: "capture" },
      { keys: "⌘⇧5", description: "Screenshot Options", category: "capture" }
    ],
    "special": [
      { keys: "⌃⌘Space", description: "Character Viewer (Emoji)", category: "text" },
      { keys: "Fn-E", description: "Character Viewer", category: "text" },
      { keys: "⌃⌘F", description: "Full Screen Toggle", category: "view" },
      { keys: "⌥⌘Esc", description: "Force Quit", category: "system" },
      { keys: "Space", description: "Quick Look Preview", category: "preview" },
      { keys: "Fn-Q", description: "Create Quick Note", category: "notes" },
      { keys: "⌃Enter", description: "Open Contextual Menu", category: "system" }
    ],
    "power": [
      { keys: "⌥⌘Power", description: "Sleep", category: "power" },
      { keys: "⌃⇧Power", description: "Sleep Displays", category: "power" },
      { keys: "⌃Power", description: "Restart/Sleep/Shutdown Dialog", category: "power" },
      { keys: "⌃⌘Power", description: "Force Restart", category: "power" },
      { keys: "⌃⌥⌘Power", description: "Shutdown", category: "power" },
      { keys: "⌃⌘Q", description: "Lock Screen", category: "security" },
      { keys: "⌘⇧Q", description: "Log Out", category: "security" },
      { keys: "⌥⌘⇧Q", description: "Log Out Immediately", category: "security" }
    ],
    "accessibility": [
      { keys: "⌃⌥⌘8", description: "Invert Colors", category: "accessibility" },
      { keys: "⌥⌘F5", description: "Accessibility Shortcuts Panel", category: "accessibility" },
      { keys: "⌃F2", description: "Move Focus to Menu Bar", category: "focus" },
      { keys: "⌃F3", description: "Move Focus to Dock", category: "focus" },
      { keys: "⌃F4", description: "Move Focus to Active Window", category: "focus" },
      { keys: "⌃F5", description: "Move Focus to Toolbar", category: "focus" },
      { keys: "⌃F6", description: "Move Focus to Floating Window", category: "focus" },
      { keys: "⌃F7", description: "Change Tab Focus Mode", category: "focus" },
      { keys: "⌃F8", description: "Move Focus to Status Menu", category: "focus" }
    ],
    "function_keys": [
      { keys: "Fn-A", description: "Show/Hide Dock", category: "dock" },
      { keys: "Fn-C", description: "Show/Hide Control Center", category: "control_center" },
      { keys: "Fn-D", description: "Start/Stop Dictation", category: "dictation" },
      { keys: "Fn-N", description: "Show/Hide Notification Center", category: "notifications" },
      { keys: "Fn-⇧A", description: "Show/Hide Launchpad", category: "launchpad" },
      { keys: "Fn-Fn", description: "Open Character Viewer", category: "text" },
      { keys: "⌘⌘", description: "Open/Close Type to Siri", category: "siri" },
      { keys: "⌘Mission Control", description: "Show Desktop", category: "mission_control" },
      { keys: "Fn-H", description: "Show Desktop", category: "mission_control" },
      { keys: "Fn-F11", description: "Show Desktop", category: "mission_control" },
      { keys: "⌃↑", description: "Mission Control", category: "mission_control" },
      { keys: "⌃↓", description: "Show App Windows", category: "mission_control" }
    ],
    "volume_brightness": [
      { keys: "⌥Volume↑", description: "Open Sound Settings", category: "settings" },
      { keys: "⌥⇧Volume↑", description: "Adjust Volume in Small Steps", category: "volume" },
      { keys: "⌥Brightness↑", description: "Open Display Settings", category: "settings" },
      { keys: "⌃Brightness↑", description: "Change External Display Brightness", category: "brightness" },
      { keys: "⌥⇧Brightness↑", description: "Adjust Brightness in Small Steps", category: "brightness" },
      { keys: "⌥Keyboard Brightness↑", description: "Open Keyboard Settings", category: "settings" },
      { keys: "⌥⇧Keyboard Brightness↑", description: "Adjust Keyboard Brightness in Small Steps", category: "keyboard_brightness" }
    ],
    "text_editing": [
      { keys: "⌘B", description: "Bold Text", category: "formatting" },
      { keys: "⌘I", description: "Italic Text", category: "formatting" },
      { keys: "⌘U", description: "Underline Text", category: "formatting" },
      { keys: "⌘K", description: "Add Web Link", category: "formatting" },
      { keys: "⌘T", description: "Show/Hide Fonts Window", category: "formatting" },
      { keys: "⌘D", description: "Select Desktop in Save/Open Dialog", category: "dialog" },
      { keys: "⌃⌘D", description: "Show/Hide Word Definition", category: "reference" },
      { keys: "⌘⇧:", description: "Show Spelling and Grammar", category: "proofing" },
      { keys: "⌘;", description: "Find Misspelled Words", category: "proofing" },
      { keys: "⌥Delete", description: "Delete Word to Left", category: "deletion" },
      { keys: "⌃H", description: "Delete Character to Left", category: "deletion" },
      { keys: "⌃D", description: "Delete Character to Right", category: "deletion" },
      { keys: "⌃K", description: "Delete to End of Line", category: "deletion" },
      { keys: "Fn↑", description: "Page Up", category: "navigation" },
      { keys: "Fn↓", description: "Page Down", category: "navigation" },
      { keys: "Fn←", description: "Home", category: "navigation" },
      { keys: "Fn→", description: "End", category: "navigation" },
      { keys: "⌘↑", description: "Move to Document Start", category: "navigation" },
      { keys: "⌘↓", description: "Move to Document End", category: "navigation" },
      { keys: "⌘←", description: "Move to Line Start", category: "navigation" },
      { keys: "⌘→", description: "Move to Line End", category: "navigation" },
      { keys: "⌥←", description: "Move to Previous Word", category: "navigation" },
      { keys: "⌥→", description: "Move to Next Word", category: "navigation" },
      { keys: "⌘⇧↑", description: "Select to Document Start", category: "selection" },
      { keys: "⌘⇧↓", description: "Select to Document End", category: "selection" },
      { keys: "⌘⇧←", description: "Select to Line Start", category: "selection" },
      { keys: "⌘⇧→", description: "Select to Line End", category: "selection" },
      { keys: "⌥⇧←", description: "Select to Word Start", category: "selection" },
      { keys: "⌥⇧→", description: "Select to Word End", category: "selection" },
      { keys: "⌃A", description: "Move to Line/Paragraph Start", category: "navigation" },
      { keys: "⌃E", description: "Move to Line/Paragraph End", category: "navigation" },
      { keys: "⌃F", description: "Move Forward One Character", category: "navigation" },
      { keys: "⌃B", description: "Move Backward One Character", category: "navigation" },
      { keys: "⌃L", description: "Center Cursor in View", category: "navigation" },
      { keys: "⌃P", description: "Move Up One Line", category: "navigation" },
      { keys: "⌃N", description: "Move Down One Line", category: "navigation" },
      { keys: "⌃O", description: "Insert New Line", category: "editing" },
      { keys: "⌃T", description: "Transpose Characters", category: "editing" },
      { keys: "⌘{", description: "Left Align", category: "alignment" },
      { keys: "⌘}", description: "Right Align", category: "alignment" },
      { keys: "⌘⇧|", description: "Center Align", category: "alignment" },
      { keys: "⌥⌘F", description: "Go to Search Field", category: "navigation" },
      { keys: "⌥⌘T", description: "Show/Hide Toolbar", category: "view" },
      { keys: "⌥⌘C", description: "Copy Style", category: "formatting" },
      { keys: "⌥⌘V", description: "Paste Style", category: "formatting" },
      { keys: "⌥⇧⌘V", description: "Paste and Match Style", category: "formatting" },
      { keys: "⌥⌘I", description: "Show/Hide Inspector", category: "view" },
      { keys: "⌘⇧P", description: "Page Setup", category: "printing" },
      { keys: "⌘⇧S", description: "Save As", category: "file" },
      { keys: "⌘⇧-", description: "Decrease Size", category: "formatting" },
      { keys: "⌘⇧+", description: "Increase Size", category: "formatting" },
      { keys: "⌘=", description: "Increase Size", category: "formatting" },
      { keys: "⌘⇧?", description: "Open Help Menu", category: "help" }
    ]
  },

  // Complete Finder shortcuts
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
      { keys: "⌘⇧U", description: "Go to Utilities", category: "navigation" },
      { keys: "⌘⇧C", description: "Go to Computer", category: "navigation" },
      { keys: "⌘⇧F", description: "Go to Recents", category: "navigation" },
      { keys: "⌘⇧I", description: "Go to iCloud Drive", category: "navigation" },
      { keys: "⌘⇧K", description: "Go to Network", category: "navigation" },
      { keys: "⌥⌘L", description: "Go to Downloads", category: "navigation" },
      { keys: "⌘⇧O", description: "Go to Documents", category: "navigation" },
      { keys: "⌘⇧R", description: "Open AirDrop", category: "navigation" },
      { keys: "⌘K", description: "Connect to Server", category: "network" },
      { keys: "→", description: "Open Folder (List View)", category: "navigation" },
      { keys: "←", description: "Close Folder (List View)", category: "navigation" },
      { keys: "⌃⌘↑", description: "Open Parent in New Window", category: "navigation" }
    ],
    "file_operations": [
      { keys: "⌘D", description: "Duplicate", category: "file" },
      { keys: "⌘Delete", description: "Move to Trash", category: "file" },
      { keys: "⌘⇧Delete", description: "Empty Trash", category: "file" },
      { keys: "⌥⌘⇧Delete", description: "Empty Trash Without Confirmation", category: "file" },
      { keys: "⌘I", description: "Get Info", category: "file" },
      { keys: "⌘R", description: "Show Original", category: "file" },
      { keys: "⌥⌘V", description: "Move Here", category: "file" },
      { keys: "⌘L", description: "Make Alias", category: "file" },
      { keys: "⌃⌘A", description: "Make Alias", category: "file" },
      { keys: "⌘E", description: "Eject", category: "file" },
      { keys: "⌘⇧N", description: "New Folder", category: "file" },
      { keys: "⌃⌘N", description: "New Folder with Selection", category: "file" },
      { keys: "⌥⌘N", description: "New Smart Folder", category: "file" },
      { keys: "⌘Y", description: "Quick Look", category: "preview" },
      { keys: "⌥⌘Y", description: "Quick Look Slideshow", category: "preview" },
      { keys: "⌘F", description: "Find in Finder", category: "search" }
    ],
    "view": [
      { keys: "⌘1", description: "Icon View", category: "view" },
      { keys: "⌘2", description: "List View", category: "view" },
      { keys: "⌘3", description: "Column View", category: "view" },
      { keys: "⌘4", description: "Gallery View", category: "view" },
      { keys: "⌘J", description: "View Options", category: "view" },
      { keys: "⌘⇧P", description: "Show/Hide Preview Pane", category: "view" },
      { keys: "⌘⇧T", description: "Show/Hide Tab Bar", category: "view" },
      { keys: "⌃⇧⌘T", description: "Add to Dock", category: "dock" },
      { keys: "⌥⌘D", description: "Show/Hide Dock", category: "dock" },
      { keys: "⌃⌘T", description: "Add to Sidebar", category: "sidebar" },
      { keys: "⌥⌘P", description: "Show/Hide Path Bar", category: "view" },
      { keys: "⌥⌘S", description: "Show/Hide Sidebar", category: "view" },
      { keys: "⌘/", description: "Show/Hide Status Bar", category: "view" },
      { keys: "⌘T", description: "Show/Hide Tab Bar (Single Tab)", category: "view" },
      { keys: "⌥⌘T", description: "Show/Hide Toolbar (Single Tab)", category: "view" }
    ],
    "window_tab": [
      { keys: "⌘N", description: "New Finder Window", category: "window" },
      { keys: "⌘T", description: "New Tab", category: "tab" },
      { keys: "⌘W", description: "Close Window/Tab", category: "window" },
      { keys: "⌥⌘W", description: "Close All Windows", category: "window" },
      { keys: "⌘M", description: "Minimize Window", category: "window" },
      { keys: "⌥⌘M", description: "Minimize All Windows", category: "window" }
    ],
    "selection": [
      { keys: "⌘A", description: "Select All", category: "selection" },
      { keys: "⌘", description: "Select Multiple Items", category: "selection" },
      { keys: "⇧", description: "Select Range", category: "selection" }
    ],
    "special": [
      { keys: "⌥", description: "Copy Item When Dragging", category: "drag" },
      { keys: "⌥⌘", description: "Create Alias When Dragging", category: "drag" },
      { keys: "⌘", description: "Move Item When Dragging to Different Volume", category: "drag" },
      { keys: "⌥", description: "Open All Folders (List View)", category: "disclosure" },
      { keys: "⌘", description: "See Path to Current Folder", category: "path" },
      { keys: "⌥", description: "Open in Separate Window", category: "window" },
      { keys: "⌘", description: "Open Folder in New Tab", category: "tab" }
    ]
  },

  // Complete Safari shortcuts
  "Safari": {
    "tabs": [
      { keys: "⌘T", description: "New Tab", category: "tab" },
      { keys: "⌘⇧T", description: "Reopen Closed Tab", category: "tab" },
      { keys: "⌘W", description: "Close Tab", category: "tab" },
      { keys: "⌘⇧W", description: "Close Window", category: "window" },
      { keys: "⌘⌥→", description: "Next Tab", category: "tab" },
      { keys: "⌘⌥←", description: "Previous Tab", category: "tab" },
      { keys: "⌃Tab", description: "Next Tab", category: "tab" },
      { keys: "⌃⇧Tab", description: "Previous Tab", category: "tab" },
      { keys: "⌘1", description: "Go to Tab 1", category: "tab" },
      { keys: "⌘2", description: "Go to Tab 2", category: "tab" },
      { keys: "⌘3", description: "Go to Tab 3", category: "tab" },
      { keys: "⌘4", description: "Go to Tab 4", category: "tab" },
      { keys: "⌘5", description: "Go to Tab 5", category: "tab" },
      { keys: "⌘6", description: "Go to Tab 6", category: "tab" },
      { keys: "⌘7", description: "Go to Tab 7", category: "tab" },
      { keys: "⌘8", description: "Go to Tab 8", category: "tab" },
      { keys: "⌘9", description: "Go to Last Tab", category: "tab" },
      { keys: "⌘⇧A", description: "Search Tabs", category: "tab" },
      { keys: "⌘⇧\\", description: "Show Tab Overview", category: "tab" }
    ],
    "navigation": [
      { keys: "⌘R", description: "Reload Page", category: "navigation" },
      { keys: "⌘⇧R", description: "Hard Reload", category: "navigation" },
      { keys: "⌘←", description: "Back", category: "navigation" },
      { keys: "⌘→", description: "Forward", category: "navigation" },
      { keys: "⌘[", description: "Back", category: "navigation" },
      { keys: "⌘]", description: "Forward", category: "navigation" },
      { keys: "⌘L", description: "Focus Address Bar", category: "navigation" },
      { keys: "⌘K", description: "Search from Address Bar", category: "search" },
      { keys: "⌘E", description: "Use Selection for Find", category: "search" },
      { keys: "⌘D", description: "Bookmark Page", category: "bookmarks" },
      { keys: "⌘⇧D", description: "Bookmark All Tabs", category: "bookmarks" },
      { keys: "⌘⇧O", description: "Bookmark Manager", category: "bookmarks" },
      { keys: "⌘⇧B", description: "Show/Hide Bookmarks Bar", category: "bookmarks" },
      { keys: "⌘0", description: "Reset Zoom", category: "zoom" },
      { keys: "⌘+", description: "Zoom In", category: "zoom" },
      { keys: "⌘-", description: "Zoom Out", category: "zoom" },
      { keys: "⌘⇧H", description: "Home Page", category: "navigation" }
    ],
    "search": [
      { keys: "⌘F", description: "Find in Page", category: "search" },
      { keys: "⌘G", description: "Find Next", category: "search" },
      { keys: "⌘⇧G", description: "Find Previous", category: "search" },
      { keys: "⌘⇧F", description: "Enter/Exit Full Screen", category: "view" }
    ],
    "reading": [
      { keys: "⌃⌘2", description: "Show/Hide Reading List", category: "reading" },
      { keys: "⌘⇧D", description: "Add to Reading List", category: "reading" },
      { keys: "⌘⇧R", description: "Open Reader", category: "reading" },
      { keys: "Esc", description: "Close Reader", category: "reading" }
    ],
    "developer": [
      { keys: "⌘⌥I", description: "Developer Tools", category: "development" },
      { keys: "⌘⌥J", description: "JavaScript Console", category: "development" },
      { keys: "⌘⌥C", description: "Inspect Element", category: "development" },
      { keys: "⌘⇧C", description: "Select Element to Inspect", category: "development" },
      { keys: "⌘⇧I", description: "Developer Tools", category: "development" }
    ],
    "bookmarks": [
      { keys: "⌃⌘1", description: "Show/Hide Bookmarks Sidebar", category: "bookmarks" },
      { keys: "⌘⌥B", description: "Bookmark Manager", category: "bookmarks" },
      { keys: "⌘Click", description: "Open All Bookmarks in Folder", category: "bookmarks" }
    ],
    "special": [
      { keys: "⌘,", description: "Safari Preferences", category: "settings" },
      { keys: "⌘⇧Delete", description: "Clear Browsing Data", category: "privacy" },
      { keys: "⌘Y", description: "History Page", category: "history" },
      { keys: "⌘⇧J", description: "Downloads", category: "downloads" },
      { keys: "Space", description: "Scroll Down", category: "scrolling" },
      { keys: "⇧Space", description: "Scroll Up", category: "scrolling" },
      { keys: "↑", description: "Scroll Up", category: "scrolling" },
      { keys: "↓", description: "Scroll Down", category: "scrolling" },
      { keys: "Home", description: "Top of Page", category: "scrolling" },
      { keys: "End", description: "Bottom of Page", category: "scrolling" }
    ]
  },

  // Complete Mail shortcuts
  "Mail": {
    "compose": [
      { keys: "⌘N", description: "New Message", category: "compose" },
      { keys: "⌥⌘N", description: "New Viewer Window", category: "window" },
      { keys: "⌥⇧⌘N", description: "New Tab", category: "tab" },
      { keys: "⇧⌘A", description: "Attach Files", category: "compose" },
      { keys: "⇧⌘V", description: "Paste as Quotation", category: "compose" },
      { keys: "⌥⌘I", description: "Append Selected Messages", category: "compose" },
      { keys: "⌥⌘B", description: "Show Bcc Field", category: "compose" },
      { keys: "⌥⌘R", description: "Show Reply-To Field", category: "compose" },
      { keys: "⇧⌘D", description: "Send Message", category: "compose" },
      { keys: "⌘Z", description: "Unsend Email", category: "compose" },
      { keys: "⇧⌘T", description: "Format as Plain Text/Rich Text", category: "formatting" }
    ],
    "reading": [
      { keys: "⌘R", description: "Reply", category: "reading" },
      { keys: "⇧⌘R", description: "Reply All", category: "reading" },
      { keys: "⇧⌘F", description: "Forward", category: "reading" },
      { keys: "⇧⌘E", description: "Redirect", category: "reading" },
      { keys: "⇧⌘N", description: "Get New Mail", category: "reading" },
      { keys: "⌥⌘J", description: "Erase Junk Mail", category: "reading" },
      { keys: "⇧⌘U", description: "Mark as Read/Unread", category: "reading" },
      { keys: "⇧⌘J", description: "Move to Junk", category: "reading" },
      { keys: "⌃⌘A", description: "Archive", category: "reading" },
      { keys: "⌃⌘L", description: "Apply Rules", category: "reading" }
    ],
    "navigation": [
      { keys: "⌃⌘S", description: "Show/Hide Sidebar", category: "navigation" },
      { keys: "⌘L", description: "Enable/Disable Message Filter", category: "navigation" },
      { keys: "⌘0", description: "Show Mail Viewer Window", category: "navigation" },
      { keys: "⌃⌘0", description: "Show Mail Activity Window", category: "navigation" },
      { keys: "⌥⌘W", description: "Close All Windows", category: "window" }
    ],
    "folders": [
      { keys: "⌘1", description: "Go to Inbox", category: "folders" },
      { keys: "⌘2", description: "Go to VIPs", category: "folders" },
      { keys: "⌘3", description: "Go to Drafts", category: "folders" },
      { keys: "⌘4", description: "Go to Sent", category: "folders" },
      { keys: "⌘5", description: "Go to Flagged", category: "folders" },
      { keys: "⌃1", description: "Move to Inbox", category: "folders" },
      { keys: "⌃2", description: "Move to VIPs", category: "folders" },
      { keys: "⌃3", description: "Move to Drafts", category: "folders" },
      { keys: "⌃4", description: "Move to Sent", category: "folders" },
      { keys: "⌃5", description: "Move to Flagged", category: "folders" }
    ]
  },

  // Complete Visual Studio Code shortcuts
  "Code": {
    "general": [
      { keys: "⌘⇧P", description: "Command Palette", category: "command" },
      { keys: "⌘P", description: "Quick Open File", category: "navigation" },
      { keys: "⌘⇧N", description: "New Window", category: "window" },
      { keys: "⌘⇧W", description: "Close Window", category: "window" },
      { keys: "⌘N", description: "New File", category: "file" },
      { keys: "⌘O", description: "Open File", category: "file" },
      { keys: "⌘S", description: "Save", category: "file" },
      { keys: "⌘⇧S", description: "Save As", category: "file" },
      { keys: "⌘⌥S", description: "Save All", category: "file" },
      { keys: "⌘W", description: "Close Editor", category: "editor" },
      { keys: "⌘K W", description: "Close All Editors", category: "editor" },
      { keys: "⌘⇧T", description: "Reopen Closed Editor", category: "editor" },
      { keys: "⌘K ⌘W", description: "Close All", category: "editor" },
      { keys: "⌘\\", description: "Split Editor", category: "editor" },
      { keys: "⌘1", description: "Focus First Editor Group", category: "editor" },
      { keys: "⌘2", description: "Focus Second Editor Group", category: "editor" },
      { keys: "⌘3", description: "Focus Third Editor Group", category: "editor" },
      { keys: "⌘K ←", description: "Focus Previous Group", category: "editor" },
      { keys: "⌘K →", description: "Focus Next Group", category: "editor" },
      { keys: "⌘⇧PageUp", description: "Move Editor Left", category: "editor" },
      { keys: "⌘⇧PageDown", description: "Move Editor Right", category: "editor" },
      { keys: "⌘K ⌘←", description: "Move Active Editor Group Left", category: "editor" },
      { keys: "⌘K ⌘→", description: "Move Active Editor Group Right", category: "editor" }
    ],
    "editing": [
      { keys: "⌘X", description: "Cut Line", category: "editing" },
      { keys: "⌘C", description: "Copy Line", category: "editing" },
      { keys: "⌘V", description: "Paste", category: "editing" },
      { keys: "⌘⇧K", description: "Delete Line", category: "editing" },
      { keys: "⌘Enter", description: "Insert Line Below", category: "editing" },
      { keys: "⌘⇧Enter", description: "Insert Line Above", category: "editing" },
      { keys: "⌥↓", description: "Move Line Down", category: "editing" },
      { keys: "⌥↑", description: "Move Line Up", category: "editing" },
      { keys: "⌥⇧↓", description: "Copy Line Down", category: "editing" },
      { keys: "⌥⇧↑", description: "Copy Line Up", category: "editing" },
      { keys: "⌘D", description: "Add Selection to Next Find Match", category: "selection" },
      { keys: "⌘K ⌘D", description: "Move Last Selection to Next Find Match", category: "selection" },
      { keys: "⌘U", description: "Undo Last Cursor Operation", category: "editing" },
      { keys: "⇧⌥I", description: "Insert Cursor at End of Each Line Selected", category: "editing" },
      { keys: "⌘⇧L", description: "Select All Occurrences of Current Selection", category: "selection" },
      { keys: "⌘F2", description: "Select All Occurrences of Current Word", category: "selection" },
      { keys: "⌘L", description: "Select Current Line", category: "selection" },
      { keys: "⌘⇧[", description: "Fold Region", category: "folding" },
      { keys: "⌘⇧]", description: "Unfold Region", category: "folding" },
      { keys: "⌘K ⌘[", description: "Fold All Subregions", category: "folding" },
      { keys: "⌘K ⌘]", description: "Unfold All Subregions", category: "folding" },
      { keys: "⌘K ⌘0", description: "Fold All", category: "folding" },
      { keys: "⌘K ⌘J", description: "Unfold All", category: "folding" },
      { keys: "⌘K ⌘C", description: "Add Line Comment", category: "comments" },
      { keys: "⌘K ⌘U", description: "Remove Line Comment", category: "comments" },
      { keys: "⌘/", description: "Toggle Line Comment", category: "comments" },
      { keys: "⇧⌥A", description: "Toggle Block Comment", category: "comments" },
      { keys: "⌥Z", description: "Toggle Word Wrap", category: "editing" }
    ],
    "navigation": [
      { keys: "⌃G", description: "Go to Line", category: "navigation" },
      { keys: "⌘T", description: "Show All Symbols", category: "navigation" },
      { keys: "⌘⇧O", description: "Go to Symbol", category: "navigation" },
      { keys: "⌘⇧M", description: "Show Problems Panel", category: "navigation" },
      { keys: "F8", description: "Go to Next Error or Warning", category: "navigation" },
      { keys: "⇧F8", description: "Go to Previous Error or Warning", category: "navigation" },
      { keys: "⌃⇧Tab", description: "Navigate Editor Group History", category: "navigation" },
      { keys: "⌃-", description: "Go Back", category: "navigation" },
      { keys: "⌃⇧-", description: "Go Forward", category: "navigation" },
      { keys: "⌃⇧M", description: "Toggle Tab Moves Focus", category: "navigation" }
    ],
    "search": [
      { keys: "⌘F", description: "Find", category: "search" },
      { keys: "⌘⌥F", description: "Replace", category: "search" },
      { keys: "⌘G", description: "Find Next", category: "search" },
      { keys: "⌘⇧G", description: "Find Previous", category: "search" },
      { keys: "⌥Enter", description: "Select All Occurrences of Find Match", category: "search" },
      { keys: "⌘⇧F", description: "Show Search Panel", category: "search" },
      { keys: "⌘⇧H", description: "Replace in Files", category: "search" },
      { keys: "⌥⌘C", description: "Toggle Find Case Sensitive", category: "search" },
      { keys: "⌥⌘R", description: "Toggle Find Regex", category: "search" },
      { keys: "⌥⌘W", description: "Toggle Find Whole Word", category: "search" }
    ],
    "debug": [
      { keys: "F9", description: "Toggle Breakpoint", category: "debug" },
      { keys: "F5", description: "Start/Continue", category: "debug" },
      { keys: "⇧F5", description: "Stop", category: "debug" },
      { keys: "F11", description: "Step Into", category: "debug" },
      { keys: "⇧F11", description: "Step Out", category: "debug" },
      { keys: "F10", description: "Step Over", category: "debug" },
      { keys: "⌘K ⌘I", description: "Show Hover", category: "debug" }
    ],
    "integrated_terminal": [
      { keys: "⌃`", description: "Show Integrated Terminal", category: "terminal" },
      { keys: "⌃⇧`", description: "Create New Terminal", category: "terminal" },
      { keys: "⌘C", description: "Copy Selection", category: "terminal" },
      { keys: "⌘V", description: "Paste into Active Terminal", category: "terminal" },
      { keys: "⌘↑", description: "Scroll Up", category: "terminal" },
      { keys: "⌘↓", description: "Scroll Down", category: "terminal" },
      { keys: "⌘PageUp", description: "Scroll Page Up", category: "terminal" },
      { keys: "⌘PageDown", description: "Scroll Page Down", category: "terminal" },
      { keys: "⌘Home", description: "Scroll to Top", category: "terminal" },
      { keys: "⌘End", description: "Scroll to Bottom", category: "terminal" }
    ]
  },

  // Complete Preview shortcuts
  "Preview": {
    "general": [
      { keys: "⌘S", description: "Save File", category: "file" },
      { keys: "⌃Tab", description: "Go to Next Tab", category: "navigation" },
      { keys: "⇧⌃Tab", description: "Go to Previous Tab", category: "navigation" },
      { keys: "⌃⌘F", description: "Enter Full Screen", category: "view" },
      { keys: "⌘P", description: "Print", category: "file" },
      { keys: "⌘C", description: "Copy Selected Text/Area", category: "editing" },
      { keys: "⌘X", description: "Cut Selected Item", category: "editing" },
      { keys: "⌘V", description: "Paste", category: "editing" }
    ],
    "navigation": [
      { keys: "↓", description: "Scroll Down Line", category: "navigation" },
      { keys: "↑", description: "Scroll Up Line", category: "navigation" },
      { keys: "PageDown", description: "Scroll Down Screen", category: "navigation" },
      { keys: "PageUp", description: "Scroll Up Screen", category: "navigation" },
      { keys: "⌥PageDown", description: "Next Document", category: "navigation" },
      { keys: "⌥PageUp", description: "Previous Document", category: "navigation" },
      { keys: "⌥↓", description: "Next Page", category: "navigation" },
      { keys: "⌥↑", description: "Previous Page", category: "navigation" }
    ],
    "zoom": [
      { keys: "⌥⌘0", description: "Zoom All Images to Actual Size", category: "zoom" },
      { keys: "⌥⌘9", description: "Zoom All Images to Fit", category: "zoom" },
      { keys: "⌥⌘+", description: "Zoom All Images In", category: "zoom" },
      { keys: "⌥⌘-", description: "Zoom All Images Out", category: "zoom" },
      { keys: "⌘R", description: "Zoom to Actual Size", category: "zoom" },
      { keys: "⌘⇧8", description: "Zoom to Selection", category: "zoom" }
    ],
    "editing": [
      { keys: "⌘K", description: "Crop Image", category: "editing" },
      { keys: "⌘R", description: "Rotate Right", category: "editing" },
      { keys: "⌘L", description: "Rotate Left", category: "editing" },
      { keys: "⌘⌥C", description: "Adjust Color", category: "editing" },
      { keys: "⌘⇧A", description: "Show Annotations Toolbar", category: "editing" }
    ],
    "special": [
      { keys: "⌘D", description: "Add Bookmark", category: "bookmarks" },
      { keys: "⌘B", description: "Hide Toolbar", category: "view" },
      { keys: "⌘⌥B", description: "Show Image Background", category: "view" },
      { keys: "`", description: "Show/Hide Magnifier", category: "view" },
      { keys: "⌘I", description: "Show Inspector", category: "view" },
      { keys: "⌘⇧S", description: "Duplicate File", category: "file" }
    ]
  },

  // Complete Photos shortcuts  
  "Photos": {
    "viewing": [
      { keys: "⌃1", description: "View Photos", category: "viewing" },
      { keys: "⌃2", description: "View Memories", category: "viewing" },
      { keys: "⌃3", description: "View Favorites", category: "viewing" },
      { keys: "⌃4", description: "View People", category: "viewing" },
      { keys: "⌃5", description: "View Places", category: "viewing" },
      { keys: "⌃6", description: "View Recent Additions", category: "viewing" },
      { keys: "⌃7", description: "View Imported", category: "viewing" },
      { keys: "Space", description: "Open/Close Photo", category: "viewing" },
      { keys: "Esc", description: "Close Photo", category: "viewing" },
      { keys: "←", description: "Previous Photo", category: "viewing" },
      { keys: "→", description: "Next Photo", category: "viewing" },
      { keys: "⌥Space", description: "Play/Pause Video", category: "viewing" },
      { keys: "⌥S", description: "Show/Hide Thumbnails", category: "viewing" }
    ],
    "editing": [
      { keys: "Return", description: "Enter/Exit Edit Mode", category: "editing" },
      { keys: "A", description: "Adjust Photo", category: "editing" },
      { keys: "⌘1", description: "Adjust Photo", category: "editing" },
      { keys: "F", description: "Apply Filter", category: "editing" },
      { keys: "⌘2", description: "Apply Filter", category: "editing" },
      { keys: "C", description: "Crop Photo", category: "editing" },
      { keys: "⌘3", description: "Crop Photo", category: "editing" },
      { keys: "⌘E", description: "Enhance Photo", category: "editing" },
      { keys: "⌘⌥R", description: "Rotate Clockwise", category: "editing" },
      { keys: "⌘R", description: "Rotate Counterclockwise", category: "editing" },
      { keys: "M", description: "Show Original (Hold)", category: "editing" },
      { keys: "⌃M", description: "Show Unadjusted", category: "editing" },
      { keys: "Z", description: "Zoom to 100%", category: "editing" },
      { keys: "⌘+", description: "Zoom In", category: "editing" },
      { keys: "⌘-", description: "Zoom Out", category: "editing" },
      { keys: "⌘L", description: "Hide Photo", category: "editing" },
      { keys: "⌘Z", description: "Undo", category: "editing" },
      { keys: "⇧⌘Z", description: "Redo", category: "editing" }
    ],
    "selection": [
      { keys: "⌘A", description: "Select All", category: "selection" },
      { keys: "⇧⌘A", description: "Deselect All", category: "selection" },
      { keys: "⇧Click", description: "Select Range", category: "selection" },
      { keys: "⌘Click", description: "Select Multiple", category: "selection" }
    ],
    "organization": [
      { keys: "⌘N", description: "Create Album", category: "organization" },
      { keys: "⇧⌘K", description: "Set Key Photo", category: "organization" },
      { keys: "⌥⌘N", description: "Create Smart Album", category: "organization" },
      { keys: "⇧⌘N", description: "Create Folder", category: "organization" },
      { keys: "⌘+", description: "Increase Thumbnail Size", category: "organization" },
      { keys: "⌘-", description: "Decrease Thumbnail Size", category: "organization" },
      { keys: "⌃⌘F", description: "Enter/Exit Full Screen", category: "organization" },
      { keys: "⇧⌘T", description: "Show/Hide Titles", category: "organization" },
      { keys: "⌘I", description: "Show/Hide Info", category: "organization" },
      { keys: "⌘D", description: "Duplicate Photo", category: "organization" },
      { keys: "⌘X", description: "Cut Photo", category: "organization" },
      { keys: "⌘C", description: "Copy Photo", category: "organization" },
      { keys: "⌘V", description: "Paste Photo", category: "organization" },
      { keys: ".", description: "Mark as Favorite", category: "organization" },
      { keys: "⌘K", description: "Show/Hide Keyword Manager", category: "organization" },
      { keys: "⌘Delete", description: "Delete from Library", category: "organization" },
      { keys: "Delete", description: "Remove from Album", category: "organization" }
    ],
    "import_export": [
      { keys: "⇧⌘I", description: "Import Photos", category: "import_export" },
      { keys: "⇧⌘E", description: "Export Photos", category: "import_export" },
      { keys: "⌘P", description: "Print", category: "import_export" }
    ]
  },

  // Complete Terminal shortcuts
  "Terminal": {
    "window_tabs": [
      { keys: "⌘N", description: "New Window", category: "window" },
      { keys: "⌃⌘N", description: "New Window with Same Command", category: "window" },
      { keys: "⌘T", description: "New Tab", category: "tab" },
      { keys: "⌃⌘T", description: "New Tab with Same Command", category: "tab" },
      { keys: "⇧⌘T", description: "Show/Hide Tab Bar", category: "tab" },
      { keys: "⇧⌘\\", description: "Show All Tabs", category: "tab" },
      { keys: "⇧⌘N", description: "New Command", category: "window" },
      { keys: "⇧⌘K", description: "New Remote Connection", category: "window" },
      { keys: "⌘I", description: "Show/Hide Inspector", category: "window" },
      { keys: "⇧⌘I", description: "Edit Title", category: "window" },
      { keys: "⌥⌘I", description: "Edit Background Color", category: "window" },
      { keys: "⌘+", description: "Make Fonts Bigger", category: "window" },
      { keys: "⌘-", description: "Make Fonts Smaller", category: "window" },
      { keys: "⌘`", description: "Next Window", category: "window" },
      { keys: "⌘⇧~", description: "Previous Window", category: "window" },
      { keys: "⌃Tab", description: "Next Tab", category: "tab" },
      { keys: "⌃⇧Tab", description: "Previous Tab", category: "tab" },
      { keys: "⌘D", description: "Split Window", category: "window" },
      { keys: "⇧⌘D", description: "Close Split Pane", category: "window" },
      { keys: "⌘W", description: "Close Tab", category: "window" },
      { keys: "⇧⌘W", description: "Close Window", category: "window" },
      { keys: "⌥⌘W", description: "Close Other Tabs", category: "window" },
      { keys: "⌥⇧⌘W", description: "Close All", category: "window" }
    ],
    "editing": [
      { keys: "⌃A", description: "Move to Beginning of Line", category: "editing" },
      { keys: "⌃E", description: "Move to End of Line", category: "editing" },
      { keys: "⌃U", description: "Erase to Beginning of Line", category: "editing" },
      { keys: "⌃K", description: "Erase to End of Line", category: "editing" },
      { keys: "⌃W", description: "Delete Word Backward", category: "editing" },
      { keys: "⌥D", description: "Delete Word Forward", category: "editing" },
      { keys: "⌃H", description: "Delete Character Backward", category: "editing" },
      { keys: "⌃D", description: "Delete Character Forward", category: "editing" },
      { keys: "⌃T", description: "Transpose Characters", category: "editing" },
      { keys: "⌃F", description: "Move Forward One Character", category: "editing" },
      { keys: "⌃B", description: "Move Backward One Character", category: "editing" },
      { keys: "⌥→", description: "Move Forward One Word", category: "editing" },
      { keys: "⌥←", description: "Move Backward One Word", category: "editing" },
      { keys: "⌃Y", description: "Paste (Yank)", category: "editing" }
    ],
    "selection": [
      { keys: "⌘X", description: "Cut", category: "selection" },
      { keys: "⌘C", description: "Copy", category: "selection" },
      { keys: "⌃⇧⌘C", description: "Copy without Background Color", category: "selection" },
      { keys: "⌥⇧⌘C", description: "Copy Plain Text", category: "selection" },
      { keys: "⌘V", description: "Paste", category: "selection" },
      { keys: "⇧⌘V", description: "Paste Selection", category: "selection" },
      { keys: "⌃⌘V", description: "Paste Escaped Text", category: "selection" },
      { keys: "⌃⇧⌘V", description: "Paste Escaped Selection", category: "selection" },
      { keys: "⌘F", description: "Find", category: "selection" },
      { keys: "⌘G", description: "Find Next", category: "selection" },
      { keys: "⌘⇧G", description: "Find Previous", category: "selection" },
      { keys: "⌘E", description: "Use Selection for Find", category: "selection" },
      { keys: "⌘J", description: "Jump to Selection", category: "selection" },
      { keys: "⌘A", description: "Select All", category: "selection" }
    ],
    "marks_bookmarks": [
      { keys: "⌘U", description: "Mark", category: "marks" },
      { keys: "⌥⌘U", description: "Mark as Bookmark", category: "marks" },
      { keys: "⇧⌘U", description: "Unmark", category: "marks" },
      { keys: "⌘Return", description: "Mark Line and Send Return", category: "marks" },
      { keys: "⇧⌘Return", description: "Send Return without Marking", category: "marks" },
      { keys: "⇧⌘M", description: "Insert Bookmark", category: "marks" },
      { keys: "⌥⇧⌘M", description: "Insert Bookmark with Name", category: "marks" },
      { keys: "⌘↑", description: "Jump to Previous Mark", category: "marks" },
      { keys: "⌘↓", description: "Jump to Next Mark", category: "marks" },
      { keys: "⌥⌘↑", description: "Jump to Previous Bookmark", category: "marks" },
      { keys: "⌥⌘↓", description: "Jump to Next Bookmark", category: "marks" },
      { keys: "⌘L", description: "Clear to Previous Mark", category: "marks" },
      { keys: "⌥⌘L", description: "Clear to Previous Bookmark", category: "marks" },
      { keys: "⌘K", description: "Clear to Start", category: "marks" },
      { keys: "⇧⌘A", description: "Select Between Marks", category: "marks" }
    ],
    "scrolling": [
      { keys: "⌘Home", description: "Scroll to Top", category: "scrolling" },
      { keys: "⌘End", description: "Scroll to Bottom", category: "scrolling" },
      { keys: "⌘PageUp", description: "Page Up", category: "scrolling" },
      { keys: "⌘PageDown", description: "Page Down", category: "scrolling" },
      { keys: "⌥⌘PageUp", description: "Line Up", category: "scrolling" },
      { keys: "⌥⌘PageDown", description: "Line Down", category: "scrolling" }
    ],
    "special": [
      { keys: "⌃⌘F", description: "Enter/Exit Full Screen", category: "special" },
      { keys: "⇧⌘C", description: "Show/Hide Colors", category: "special" },
      { keys: "⌘,", description: "Terminal Preferences", category: "special" },
      { keys: "⌘.", description: "Break (Control-C)", category: "special" },
      { keys: "⌘P", description: "Print", category: "special" },
      { keys: "⌥⌘R", description: "Soft Reset Terminal", category: "special" },
      { keys: "⌃⌥⌘R", description: "Hard Reset Terminal", category: "special" },
      { keys: "⌘S", description: "Export Text As", category: "special" },
      { keys: "⇧⌘S", description: "Export Selected Text As", category: "special" },
      { keys: "⌃R", description: "Reverse Search Command History", category: "special" },
      { keys: "⌘R", description: "Toggle Mouse Reporting", category: "special" },
      { keys: "⌘⌥O", description: "Toggle Use Option as Meta Key", category: "special" },
      { keys: "⌃⇧⌘?", description: "Open Man Page for Selection", category: "special" },
      { keys: "⌃⌥⌘/", description: "Search Man Page Index", category: "special" },
      { keys: "Tab", description: "Complete Filename", category: "special" },
      { keys: "Tab Tab", description: "Show Completions", category: "special" }
    ]
  },

  // Complete Music/iTunes shortcuts
  "Music": {
    "playback": [
      { keys: "Space", description: "Play/Pause", category: "playback" },
      { keys: "Return", description: "Play Selected Song", category: "playback" },
      { keys: "⌥⌘→", description: "Move Forward in Song", category: "playback" },
      { keys: "⌥⌘←", description: "Move Backward in Song", category: "playback" },
      { keys: "⌘.", description: "Stop", category: "playback" },
      { keys: "→", description: "Next Song", category: "playback" },
      { keys: "←", description: "Previous Song", category: "playback" },
      { keys: "⌘L", description: "Show Currently Playing", category: "playback" },
      { keys: "⌥⌘U", description: "Show Playing Next Queue", category: "playback" },
      { keys: "⌥→", description: "Next Album", category: "playback" },
      { keys: "⌥←", description: "Previous Album", category: "playback" },
      { keys: "⌘↑", description: "Increase Volume", category: "playback" },
      { keys: "⌘↓", description: "Decrease Volume", category: "playback" },
      { keys: "⌥⌘E", description: "Open Equalizer", category: "playback" },
      { keys: "⇧⌘→", description: "Next Chapter", category: "playback" },
      { keys: "⇧⌘←", description: "Previous Chapter", category: "playback" },
      { keys: "⌘U", description: "Stream Audio URL", category: "playback" }
    ],
    "playlists": [
      { keys: "⌘N", description: "New Playlist", category: "playlists" },
      { keys: "⇧⌘N", description: "New Playlist from Selection", category: "playlists" },
      { keys: "⌥⌘N", description: "New Smart Playlist", category: "playlists" },
      { keys: "⌥Space", description: "Start Genius Shuffle", category: "playlists" },
      { keys: "⌘R", description: "Refresh Genius Playlist", category: "playlists" },
      { keys: "Delete", description: "Delete from Playlist", category: "playlists" },
      { keys: "⌘Delete", description: "Delete without Confirmation", category: "playlists" },
      { keys: "⌥Delete", description: "Delete from Library", category: "playlists" }
    ],
    "library": [
      { keys: "⌘O", description: "Add File to Library", category: "library" },
      { keys: "⇧⌘R", description: "Show Song File Location", category: "library" },
      { keys: "⌘F", description: "Search", category: "library" },
      { keys: "⌘Z", description: "Undo", category: "library" },
      { keys: "⌘X", description: "Cut Song Info/Artwork", category: "library" },
      { keys: "⌘C", description: "Copy Song Info/Artwork", category: "library" },
      { keys: "⌘V", description: "Paste Song Info/Artwork", category: "library" },
      { keys: "⌘A", description: "Select All", category: "library" },
      { keys: "⌘B", description: "Show/Hide Column Browser", category: "library" },
      { keys: "⇧⌘A", description: "Deselect All", category: "library" }
    ],
    "window": [
      { keys: "⌥⌘M", description: "Open/Close MiniPlayer", category: "window" },
      { keys: "⇧⌘M", description: "Open/Close MiniPlayer", category: "window" },
      { keys: "⇧⌘F", description: "Open/Close Full Screen Player", category: "window" },
      { keys: "⌃⌘F", description: "Toggle Full Screen", category: "window" },
      { keys: "⌘/", description: "Show/Hide Status Bar", category: "window" },
      { keys: "⌘I", description: "Show Song Info", category: "window" },
      { keys: "⌘[", description: "Previous Song Info", category: "window" },
      { keys: "⌘]", description: "Next Song Info", category: "window" },
      { keys: "⌘J", description: "View Options", category: "window" },
      { keys: "⌘T", description: "Turn Visualizer On/Off", category: "window" },
      { keys: "?", description: "Show Visualizer Options", category: "window" },
      { keys: "⌘R", description: "Refresh Apple Music/iTunes Store", category: "window" },
      { keys: "⌘0", description: "Open Music Window", category: "window" },
      { keys: "⌘W", description: "Close Music Window", category: "window" },
      { keys: "⌘M", description: "Put Window in Dock", category: "window" },
      { keys: "⌘H", description: "Hide Music", category: "window" },
      { keys: "⌥⌘H", description: "Hide Other Applications", category: "window" }
    ],
    "itunes_store": [
      { keys: "⌥Return", description: "Search iTunes Store", category: "itunes_store" },
      { keys: "⌘]", description: "Next Page", category: "itunes_store" },
      { keys: "⌘[", description: "Previous Page", category: "itunes_store" },
      { keys: "⌘R", description: "Reload Page", category: "itunes_store" }
    ],
    "general": [
      { keys: "⌘,", description: "Music Preferences", category: "general" },
      { keys: "⌘Q", description: "Quit Music", category: "general" },
      { keys: "⌘E", description: "Eject CD", category: "general" },
      { keys: "⌘?", description: "Help Menu", category: "general" },
      { keys: "⌥", description: "Open Different Library (while opening)", category: "general" }
    ]
  },

  // Complete TextEdit shortcuts
  "TextEdit": {
    "formatting": [
      { keys: "⌘B", description: "Bold", category: "formatting" },
      { keys: "⌘I", description: "Italic", category: "formatting" },
      { keys: "⌘U", description: "Underline", category: "formatting" },
      { keys: "⌘T", description: "Show Fonts", category: "formatting" },
      { keys: "⇧⌘C", description: "Show Colors", category: "formatting" },
      { keys: "⌘+", description: "Bigger Font", category: "formatting" },
      { keys: "⌘-", description: "Smaller Font", category: "formatting" },
      { keys: "⌥⌘C", description: "Copy Style", category: "formatting" },
      { keys: "⌥⌘V", description: "Paste Style", category: "formatting" },
      { keys: "⌘{", description: "Align Left", category: "formatting" },
      { keys: "⌘|", description: "Align Center", category: "formatting" },
      { keys: "⌘}", description: "Align Right", category: "formatting" },
      { keys: "⌘]", description: "Increase Indentation", category: "formatting" },
      { keys: "⌘[", description: "Decrease Indentation", category: "formatting" },
      { keys: "⌘'", description: "Increase Quote Level", category: "formatting" },
      { keys: "⌥⌘'", description: "Decrease Quote Level", category: "formatting" },
      { keys: "⇧⌘T", description: "Make Rich Text", category: "formatting" }
    ],
    "editing": [
      { keys: "⌘:", description: "Show Spelling and Grammar", category: "editing" },
      { keys: "⌘;", description: "Check Document Now", category: "editing" },
      { keys: "⌘⇧:", description: "Spelling and Grammar", category: "editing" },
      { keys: "⌘Return", description: "Insert Line Break", category: "editing" },
      { keys: "⌘⇧Return", description: "Insert Page Break", category: "editing" },
      { keys: "fn fn", description: "Start Dictation", category: "editing" },
      { keys: "⌃⌘Space", description: "Special Characters", category: "editing" }
    ],
    "general": [
      { keys: "⌘N", description: "New Document", category: "general" },
      { keys: "⌘O", description: "Open", category: "general" },
      { keys: "⌘S", description: "Save", category: "general" },
      { keys: "⇧⌘S", description: "Save As", category: "general" },
      { keys: "⌘P", description: "Print", category: "general" },
      { keys: "⌘W", description: "Close", category: "general" },
      { keys: "⌘Q", description: "Quit", category: "general" },
      { keys: "⌘,", description: "Preferences", category: "general" },
      { keys: "⌘?", description: "Help", category: "general" }
    ]
  },

  // Complete Notes shortcuts
  "Notes": {
    "general": [
      { keys: "⌘N", description: "New Note", category: "general" },
      { keys: "⌘⇧N", description: "New Folder", category: "general" },
      { keys: "⌘Delete", description: "Delete Note", category: "general" },
      { keys: "⌘[", description: "Go Back", category: "general" },
      { keys: "⌘]", description: "Go Forward", category: "general" },
      { keys: "⌘⇧L", description: "Show/Hide Note List", category: "general" },
      { keys: "⌘⇧F", description: "Show/Hide Folder List", category: "general" }
    ],
    "formatting": [
      { keys: "⌘B", description: "Bold", category: "formatting" },
      { keys: "⌘I", description: "Italic", category: "formatting" },
      { keys: "⌘U", description: "Underline", category: "formatting" },
      { keys: "⌘T", description: "Show Fonts", category: "formatting" },
      { keys: "⇧⌘T", description: "Title", category: "formatting" },
      { keys: "⇧⌘H", description: "Heading", category: "formatting" },
      { keys: "⇧⌘B", description: "Body", category: "formatting" },
      { keys: "⇧⌘U", description: "Bulleted List", category: "formatting" },
      { keys: "⇧⌘O", description: "Numbered List", category: "formatting" },
      { keys: "⇧⌘-", description: "Dashed List", category: "formatting" },
      { keys: "⇧⌘E", description: "Highlight", category: "formatting" }
    ],
    "tables": [
      { keys: "⌥⌘T", description: "Insert Table", category: "tables" },
      { keys: "Tab", description: "Next Cell", category: "tables" },
      { keys: "⇧Tab", description: "Previous Cell", category: "tables" },
      { keys: "Return", description: "Next Row", category: "tables" }
    ],
    "attachments": [
      { keys: "⌘⇧A", description: "Add Attachment", category: "attachments" },
      { keys: "⌘⇧M", description: "Insert Markup", category: "attachments" },
      { keys: "⌘K", description: "Add Link", category: "attachments" }
    ]
  },

  // Complete Activity Monitor shortcuts
  "Activity Monitor": {
    "general": [
      { keys: "⌘1", description: "CPU Tab", category: "general" },
      { keys: "⌘2", description: "Memory Tab", category: "general" },
      { keys: "⌘3", description: "Energy Tab", category: "general" },
      { keys: "⌘4", description: "Disk Tab", category: "general" },
      { keys: "⌘5", description: "Network Tab", category: "general" },
      { keys: "⌘6", description: "GPU Tab", category: "general" },
      { keys: "⌘7", description: "Cache Tab", category: "general" },
      { keys: "⌘Q", description: "Quit Process", category: "general" },
      { keys: "⌥⌘Q", description: "Force Quit Process", category: "general" },
      { keys: "⌘R", description: "Refresh", category: "general" },
      { keys: "⌘F", description: "Search Processes", category: "general" },
      { keys: "⌘I", description: "Get Process Info", category: "general" }
    ]
  },

  // Complete Console shortcuts
  "Console": {
    "search": [
      { keys: "⌥⌘F", description: "Search Log Messages", category: "search" },
      { keys: "⌘F", description: "Find Text in Messages", category: "search" },
      { keys: "⌘G", description: "Find Next", category: "search" },
      { keys: "⇧⌘G", description: "Find Previous", category: "search" }
    ],
    "navigation": [
      { keys: "⌘K", description: "Clear Messages", category: "navigation" },
      { keys: "⇧⌘R", description: "Reload Messages", category: "navigation" },
      { keys: "⇧⌘N", description: "Jump to Most Recent", category: "navigation" },
      { keys: "⌃⌘S", description: "Show/Hide Sidebar", category: "navigation" },
      { keys: "⌘R", description: "Reveal Report in Finder", category: "navigation" },
      { keys: "→", description: "Expand Log Message", category: "navigation" },
      { keys: "←", description: "Collapse Log Message", category: "navigation" },
      { keys: "⌃⌘F", description: "Enter/Exit Full Screen", category: "navigation" },
      { keys: "⌘C", description: "Copy Selected Text", category: "navigation" }
    ]
  },

  // Complete Disk Utility shortcuts
  "Disk Utility": {
    "general": [
      { keys: "⌘R", description: "Refresh", category: "general" },
      { keys: "⌘E", description: "Erase", category: "general" },
      { keys: "⌘B", description: "Burn", category: "general" },
      { keys: "⌘I", description: "Get Info", category: "general" },
      { keys: "⌘M", description: "Mount", category: "general" },
      { keys: "⌘U", description: "Unmount", category: "general" },
      { keys: "⌘1", description: "Show All Devices", category: "general" },
      { keys: "⌘2", description: "Show Only Volumes", category: "general" }
    ]
  },

  // Complete Calendar shortcuts
  "Calendar": {
    "navigation": [
      { keys: "⌘T", description: "Go to Today", category: "navigation" },
      { keys: "⌘→", description: "Next Period", category: "navigation" },
      { keys: "⌘←", description: "Previous Period", category: "navigation" },
      { keys: "⌘1", description: "Day View", category: "navigation" },
      { keys: "⌘2", description: "Week View", category: "navigation" },
      { keys: "⌘3", description: "Month View", category: "navigation" },
      { keys: "⌘4", description: "Year View", category: "navigation" }
    ],
    "events": [
      { keys: "⌘N", description: "New Event", category: "events" },
      { keys: "⌘D", description: "Duplicate Event", category: "events" },
      { keys: "Delete", description: "Delete Event", category: "events" },
      { keys: "⌘I", description: "Get Event Info", category: "events" },
      { keys: "⌘E", description: "Edit Event", category: "events" }
    ]
  },

  // Complete Contacts shortcuts
  "Contacts": {
    "general": [
      { keys: "⌘N", description: "New Contact", category: "general" },
      { keys: "⌘⇧N", description: "New Group", category: "general" },
      { keys: "⌘E", description: "Edit Contact", category: "general" },
      { keys: "⌘D", description: "Duplicate Contact", category: "general" },
      { keys: "Delete", description: "Delete Contact", category: "general" },
      { keys: "⌘A", description: "Select All", category: "general" },
      { keys: "⌘F", description: "Find", category: "general" },
      { keys: "⌘1", description: "Show in Groups", category: "general" },
      { keys: "⌘2", description: "Show in List", category: "general" }
    ]
  },

  // Complete Reminders shortcuts
  "Reminders": {
    "general": [
      { keys: "⌘N", description: "New Reminder", category: "general" },
      { keys: "⌘⇧N", description: "New List", category: "general" },
      { keys: "Return", description: "Add New Reminder", category: "general" },
      { keys: "Space", description: "Mark Complete", category: "general" },
      { keys: "⌘I", description: "Get Info", category: "general" },
      { keys: "Delete", description: "Delete Reminder", category: "general" },
      { keys: "⌘1", description: "Show Today", category: "general" },
      { keys: "⌘2", description: "Show Scheduled", category: "general" },
      { keys: "⌘3", description: "Show All", category: "general" },
      { keys: "⌘4", description: "Show Flagged", category: "general" },
      { keys: "⌘5", description: "Show Completed", category: "general" }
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
    'Google Chrome': 'Safari',
    'Chrome': 'Safari',
    'Visual Studio Code': 'Code',
    'Code': 'Code',
    'Terminal': 'Terminal',
    'Finder': 'Finder',
    'Safari': 'Safari',
    'Mail': 'Mail',
    'Preview': 'Preview',
    'Photos': 'Photos',
    'Music': 'Music',
    'iTunes': 'Music',
    'TextEdit': 'TextEdit',
    'Notes': 'Notes',
    'Activity Monitor': 'Activity Monitor',
    'Console': 'Console',
    'Disk Utility': 'Disk Utility',
    'Calendar': 'Calendar',
    'Contacts': 'Contacts',
    'Reminders': 'Reminders'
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

// Browser environment - expose functions globally
if (typeof window !== 'undefined') {
  window.shortcutsDB = shortcutsDB;
  window.getShortcutsForApp = getShortcutsForApp;
  window.searchShortcuts = searchShortcuts;
  window.normalizeAppName = normalizeAppName;
} 