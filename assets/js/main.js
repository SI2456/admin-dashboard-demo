/* ============================================================
   SaaSBoard Pro — Main JavaScript
   Handles: Dark Mode, Sidebar Toggle, Dropdowns, Tabs, Search
   ============================================================ */

;(function () {
  'use strict';

  // ── DOM References ──────────────────────────────────────────
  const body = document.body;
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const darkModeBtn = document.getElementById('darkModeBtn');
  const darkModeIcon = document.getElementById('darkModeIcon');

  // ── Dark Mode ───────────────────────────────────────────────
  // Persist preference in localStorage
  function initDarkMode() {
    const saved = localStorage.getItem('saasboard-dark-mode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (saved === 'true' || (saved === null && prefersDark)) {
      body.classList.add('dark');
      updateDarkModeIcon(true);
    }
  }

  function toggleDarkMode() {
    const isDark = body.classList.toggle('dark');
    localStorage.setItem('saasboard-dark-mode', isDark);
    updateDarkModeIcon(isDark);

    // Dispatch custom event for chart theme updates
    window.dispatchEvent(new CustomEvent('themechange', { detail: { dark: isDark } }));
  }

  function updateDarkModeIcon(isDark) {
    if (!darkModeIcon) return;
    darkModeIcon.className = isDark
      ? 'ph-bold ph-sun'
      : 'ph-bold ph-moon';
  }

  if (darkModeBtn) {
    darkModeBtn.addEventListener('click', toggleDarkMode);
  }

  initDarkMode();

  // ── Mobile Sidebar Toggle ──────────────────────────────────
  function openSidebar() {
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
    body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    body.style.overflow = '';
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', openSidebar);
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
  }

  // Close sidebar on window resize to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      closeSidebar();
    }
  });

  // ── Dropdown Menus ──────────────────────────────────────────
  // Click-based dropdowns for notification bell and user avatar
  document.querySelectorAll('[data-dropdown]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      const menuId = this.getAttribute('data-dropdown');
      const menu = document.getElementById(menuId);
      if (!menu) return;

      // Close all other open dropdowns
      document.querySelectorAll('.dropdown-menu.active').forEach(function (openMenu) {
        if (openMenu.id !== menuId) {
          openMenu.classList.remove('active');
        }
      });

      menu.classList.toggle('active');
    });
  });

  // Close dropdowns on outside click
  document.addEventListener('click', function () {
    document.querySelectorAll('.dropdown-menu.active').forEach(function (menu) {
      menu.classList.remove('active');
    });
  });

  // Prevent dropdown menus from closing when clicking inside them
  document.querySelectorAll('.dropdown-menu').forEach(function (menu) {
    menu.addEventListener('click', function (e) {
      e.stopPropagation();
    });
  });

  // ── Tab Navigation ──────────────────────────────────────────
  document.querySelectorAll('[data-tab-group]').forEach(function (tabGroup) {
    const buttons = tabGroup.querySelectorAll('.tab-btn');
    const containerId = tabGroup.getAttribute('data-tab-group');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetTab = this.getAttribute('data-tab');

        // Update active button
        buttons.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        // Show target tab content
        const container = document.getElementById(containerId) || document.body;
        container.querySelectorAll('.tab-content').forEach(function (content) {
          content.classList.remove('active');
        });

        const targetContent = container.querySelector('[data-tab-content="' + targetTab + '"]');
        if (targetContent) {
          targetContent.classList.add('active');
        }
      });
    });
  });

  // ── Search Functionality ────────────────────────────────────
  // Simple filter for user tables
  const searchInputs = document.querySelectorAll('[data-search-target]');
  searchInputs.forEach(function (input) {
    input.addEventListener('input', function () {
      const query = this.value.toLowerCase().trim();
      const targetId = this.getAttribute('data-search-target');
      const tableBody = document.getElementById(targetId);
      if (!tableBody) return;

      const rows = tableBody.querySelectorAll('tr');
      rows.forEach(function (row) {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
      });
    });
  });

  // ── Notification Mark as Read ───────────────────────────────
  document.querySelectorAll('.notification-item').forEach(function (item) {
    item.addEventListener('click', function () {
      const dot = this.querySelector('.notification-unread');
      if (dot) {
        dot.style.transition = 'opacity 0.3s ease';
        dot.style.opacity = '0';
        setTimeout(function () { dot.remove(); }, 300);
      }
    });
  });

  // ── Smooth Page Transitions ─────────────────────────────────
  // Add entrance animations to stat cards on load
  window.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.animate-fade-in-up').forEach(function (el) {
      el.style.opacity = '0';
      requestAnimationFrame(function () {
        el.style.opacity = '';
      });
    });
  });

  // ── Toggle Switches ─────────────────────────────────────────
  document.querySelectorAll('.toggle-switch input').forEach(function (toggle) {
    toggle.addEventListener('change', function () {
      const settingName = this.getAttribute('data-setting') || 'unnamed';
      console.log('Setting toggled:', settingName, '→', this.checked);
    });
  });

  // ── Keyboard Shortcuts ──────────────────────────────────────
  document.addEventListener('keydown', function (e) {
    // Ctrl/Cmd + K → Focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      const searchField = document.querySelector('.search-box input');
      if (searchField) searchField.focus();
    }

    // Escape → Close open modals/dropdowns/sidebar
    if (e.key === 'Escape') {
      closeSidebar();
      document.querySelectorAll('.dropdown-menu.active').forEach(function (menu) {
        menu.classList.remove('active');
      });
    }
  });

})();
