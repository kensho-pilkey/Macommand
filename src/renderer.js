// Main application state
class ShortcutApp {
    constructor() {
        this.currentApp = 'System';
        this.shortcuts = [];
        this.filteredShortcuts = [];
        this.selectedIndex = 0;
        this.searchQuery = '';
        
        this.initializeElements();
        this.setupEventListeners();
        this.loadShortcuts();
    }

    initializeElements() {
        this.elements = {
            currentApp: document.getElementById('currentApp'),
            searchInput: document.getElementById('searchInput'),
            shortcutsContainer: document.getElementById('shortcutsContainer'),
            emptyState: document.getElementById('emptyState')
        };
    }

    setupEventListeners() {
        // Search input events
        this.elements.searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            this.handleKeydown(e);
        });

        // IPC events from main process
        window.electronAPI.onAppChanged((appData) => {
            this.handleAppChange(appData);
        });

        window.electronAPI.onWindowHidden(() => {
            this.resetSearch();
        });

        // Focus search input when window is shown
        this.elements.searchInput.focus();
    }

    handleAppChange(appData) {
        this.currentApp = appData.name;
        this.elements.currentApp.textContent = appData.name || 'System';
        this.loadShortcuts();
    }

    loadShortcuts() {
        // Get shortcuts for current app
        this.shortcuts = getShortcutsForApp(this.currentApp);
        this.filteredShortcuts = [...this.shortcuts];
        this.selectedIndex = 0;
        this.renderShortcuts();
    }

    handleSearch(query) {
        this.searchQuery = query;
        this.filteredShortcuts = searchShortcuts(this.shortcuts, query);
        this.selectedIndex = 0;
        this.renderShortcuts();
    }

    handleKeydown(e) {
        switch (e.key) {
            case 'Escape':
                e.preventDefault();
                this.hideWindow();
                break;

            case 'ArrowDown':
                e.preventDefault();
                this.selectNext();
                break;

            case 'ArrowUp':
                e.preventDefault();
                this.selectPrevious();
                break;

            case 'Enter':
                e.preventDefault();
                this.copySelectedShortcut();
                break;

            case 'c':
                if (e.metaKey) {
                    e.preventDefault();
                    this.copySelectedDescription();
                }
                break;

            default:
                // Focus search input for typing
                if (!e.metaKey && !e.ctrlKey && !e.altKey) {
                    if (document.activeElement !== this.elements.searchInput) {
                        this.elements.searchInput.focus();
                    }
                }
                break;
        }
    }

    selectNext() {
        if (this.filteredShortcuts.length === 0) return;
        this.selectedIndex = Math.min(this.selectedIndex + 1, this.filteredShortcuts.length - 1);
        this.updateSelection();
    }

    selectPrevious() {
        if (this.filteredShortcuts.length === 0) return;
        this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
        this.updateSelection();
    }

    updateSelection() {
        const items = document.querySelectorAll('.shortcut-item');
        items.forEach((item, index) => {
            item.classList.toggle('selected', index === this.selectedIndex);
        });
        
        // Scroll selected item into view
        const selectedItem = items[this.selectedIndex];
        if (selectedItem) {
            selectedItem.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }
    }

    async copySelectedShortcut() {
        if (this.filteredShortcuts.length === 0) return;
        
        const selectedShortcut = this.filteredShortcuts[this.selectedIndex];
        if (selectedShortcut) {
            try {
                await navigator.clipboard.writeText(selectedShortcut.keys);
                this.showNotification(`Copied: ${selectedShortcut.keys}`);
            } catch (err) {
                console.error('Failed to copy shortcut:', err);
            }
        }
    }

    async copySelectedDescription() {
        if (this.filteredShortcuts.length === 0) return;
        
        const selectedShortcut = this.filteredShortcuts[this.selectedIndex];
        if (selectedShortcut) {
            try {
                await navigator.clipboard.writeText(selectedShortcut.description);
                this.showNotification(`Copied: ${selectedShortcut.description}`);
            } catch (err) {
                console.error('Failed to copy description:', err);
            }
        }
    }

    showNotification(message) {
        // Simple notification - could be enhanced with a toast system
        console.log(message);
        
        // Flash the selected item to indicate action
        const selectedItem = document.querySelector('.shortcut-item.selected');
        if (selectedItem) {
            selectedItem.style.background = 'rgba(76, 175, 80, 0.3)';
            setTimeout(() => {
                selectedItem.style.background = '';
            }, 200);
        }
    }

    renderShortcuts() {
        const container = this.elements.shortcutsContainer;
        const emptyState = this.elements.emptyState;

        if (this.filteredShortcuts.length === 0) {
            container.style.display = 'none';
            emptyState.style.display = 'flex';
            return;
        }

        container.style.display = 'block';
        emptyState.style.display = 'none';

        // Group shortcuts by category for better organization
        const groupedShortcuts = this.groupShortcutsByCategory(this.filteredShortcuts);
        
        container.innerHTML = '';
        
        Object.entries(groupedShortcuts).forEach(([category, shortcuts]) => {
            // Only show category headers if we have multiple categories and not searching
            if (Object.keys(groupedShortcuts).length > 1 && !this.searchQuery) {
                const categoryHeader = document.createElement('div');
                categoryHeader.className = 'category-header';
                categoryHeader.textContent = this.formatCategoryName(category);
                container.appendChild(categoryHeader);
            }

            shortcuts.forEach((shortcut, index) => {
                const shortcutElement = this.createShortcutElement(shortcut, index);
                container.appendChild(shortcutElement);
            });
        });

        // Update selection
        this.updateSelection();
    }

    groupShortcutsByCategory(shortcuts) {
        const grouped = {};
        
        shortcuts.forEach(shortcut => {
            const category = shortcut.category || 'general';
            if (!grouped[category]) {
                grouped[category] = [];
            }
            grouped[category].push(shortcut);
        });

        // Sort categories by importance
        const categoryOrder = ['editing', 'navigation', 'file', 'tab', 'window', 'view', 'search', 'general', 'system'];
        const sortedGrouped = {};
        
        categoryOrder.forEach(category => {
            if (grouped[category]) {
                sortedGrouped[category] = grouped[category];
            }
        });
        
        // Add any remaining categories
        Object.keys(grouped).forEach(category => {
            if (!sortedGrouped[category]) {
                sortedGrouped[category] = grouped[category];
            }
        });

        return sortedGrouped;
    }

    formatCategoryName(category) {
        const categoryNames = {
            'editing': 'Text Editing',
            'navigation': 'Navigation',
            'file': 'File Operations',
            'tab': 'Tab Management',
            'window': 'Window Management',
            'view': 'View Options',
            'search': 'Search & Find',
            'general': 'General',
            'system': 'System',
            'development': 'Development',
            'privacy': 'Privacy',
            'control': 'Process Control',
            'selection': 'Text Selection'
        };
        
        return categoryNames[category] || category.charAt(0).toUpperCase() + category.slice(1);
    }

    createShortcutElement(shortcut, globalIndex) {
        const item = document.createElement('div');
        item.className = 'shortcut-item';
        item.setAttribute('data-index', globalIndex);

        // Handle click selection
        item.addEventListener('click', () => {
            this.selectedIndex = Array.from(this.elements.shortcutsContainer.querySelectorAll('.shortcut-item')).indexOf(item);
            this.updateSelection();
        });

        // Handle double-click to copy
        item.addEventListener('dblclick', () => {
            this.copySelectedShortcut();
        });

        const shortcutInfo = document.createElement('div');
        shortcutInfo.className = 'shortcut-info';

        const description = document.createElement('div');
        description.className = 'shortcut-description';
        description.textContent = shortcut.description;

        const category = document.createElement('div');
        category.className = 'shortcut-category';
        category.textContent = this.formatCategoryName(shortcut.category);

        shortcutInfo.appendChild(description);
        shortcutInfo.appendChild(category);

        const keysContainer = document.createElement('div');
        keysContainer.className = 'shortcut-keys';
        keysContainer.innerHTML = this.formatKeys(shortcut.keys);

        item.appendChild(shortcutInfo);
        item.appendChild(keysContainer);

        return item;
    }

    formatKeys(keys) {
        // Split keys by common separators and format each key
        const keyParts = keys.split(/[\+\-\s]+/).filter(part => part.trim());
        
        return keyParts.map(key => {
            const formattedKey = this.formatSingleKey(key.trim());
            return `<span class="key">${formattedKey}</span>`;
        }).join('');
    }

    formatSingleKey(key) {
        // Map of key replacements for better visual representation
        const keyMappings = {
            'cmd': '⌘',
            'command': '⌘',
            'ctrl': '⌃',
            'control': '⌃',
            'alt': '⌥',
            'option': '⌥',
            'shift': '⇧',
            'up': '↑',
            'down': '↓',
            'left': '←',
            'right': '→',
            'enter': '⏎',
            'return': '⏎',
            'space': '⎵',
            'tab': '⇥',
            'delete': '⌫',
            'backspace': '⌫',
            'escape': '⎋',
            'esc': '⎋'
        };

        const lowerKey = key.toLowerCase();
        return keyMappings[lowerKey] || key;
    }

    resetSearch() {
        this.elements.searchInput.value = '';
        this.searchQuery = '';
        this.loadShortcuts();
        this.elements.searchInput.focus();
    }

    hideWindow() {
        window.electronAPI.hideWindow();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ShortcutApp();
});

// Handle window focus to reset search input focus
window.addEventListener('focus', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.focus();
    }
}); 