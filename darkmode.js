/* ============================================
   NEXT INSIGHT - DARK MODE MANAGEMENT
   Advanced Dark Mode Functionality
   ============================================ */

class DarkModeManager {
  constructor() {
    this.storageKey = 'nextinsight-darkmode';
    this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    this.init();
  }

  init() {
    // Load saved preference or system preference
    const savedMode = localStorage.getItem(this.storageKey);
    
    if (savedMode !== null) {
      // User has set preference
      if (savedMode === 'true') {
        this.enable();
      } else {
        this.disable();
      }
    } else {
      // Use system preference
      if (this.mediaQuery.matches) {
        this.enable();
      } else {
        this.disable();
      }
    }

    // Listen for system theme changes
    this.mediaQuery.addEventListener('change', (e) => {
      if (localStorage.getItem(this.storageKey) === null) {
        if (e.matches) {
          this.enable();
        } else {
          this.disable();
        }
      }
    });

    // Setup toggle button
    this.setupToggleButton();
  }

  enable() {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.body.classList.add('dark-mode');
    localStorage.setItem(this.storageKey, 'true');
    this.updateToggleIcon();
    this.dispatchEvent('dark-mode-enabled');
  }

  disable() {
    document.documentElement.removeAttribute('data-theme');
    document.body.classList.remove('dark-mode');
    localStorage.setItem(this.storageKey, 'false');
    this.updateToggleIcon();
    this.dispatchEvent('dark-mode-disabled');
  }

  toggle() {
    if (document.body.classList.contains('dark-mode')) {
      this.disable();
    } else {
      this.enable();
    }
  }

  isEnabled() {
    return document.body.classList.contains('dark-mode');
  }

  updateToggleIcon() {
    const toggle = document.querySelector('.dark-mode-toggle');
    if (toggle) {
      if (this.isEnabled()) {
        toggle.innerHTML = '☀️';
        toggle.setAttribute('title', 'Light Mode');
        toggle.setAttribute('aria-label', 'Switch to Light Mode');
      } else {
        toggle.innerHTML = '🌙';
        toggle.setAttribute('title', 'Dark Mode');
        toggle.setAttribute('aria-label', 'Switch to Dark Mode');
      }
    }
  }

  setupToggleButton() {
    const toggle = document.querySelector('.dark-mode-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => this.toggle());
      this.updateToggleIcon();
    }
  }

  dispatchEvent(eventName) {
    const event = new CustomEvent(eventName, {
      detail: { isDarkMode: this.isEnabled() }
    });
    document.dispatchEvent(event);
  }

  // Get current theme
  getTheme() {
    return this.isEnabled() ? 'dark' : 'light';
  }

  // Set theme explicitly
  setTheme(theme) {
    if (theme === 'dark') {
      this.enable();
    } else if (theme === 'light') {
      this.disable();
    } else if (theme === 'auto') {
      localStorage.removeItem(this.storageKey);
      if (this.mediaQuery.matches) {
        this.enable();
      } else {
        this.disable();
      }
    }
  }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.darkModeManager = new DarkModeManager();
  });
} else {
  window.darkModeManager = new DarkModeManager();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DarkModeManager;
}

console.log('Dark Mode Manager loaded');
