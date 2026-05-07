// script.js - Minimalist Dashboard Functionality

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const mobileToggle = document.getElementById('mobileToggle');
  const searchInput = document.getElementById('searchInput');
  const addTaskBtn = document.getElementById('addTaskBtn');

  // MOBILE SIDEBAR TOGGLE
  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('active');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
          sidebar.classList.remove('active');
        }
      }
    });
  }

  // SEARCH FILTERING
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const searchItems = document.querySelectorAll('[data-search]');

      searchItems.forEach(item => {
        const text = item.getAttribute('data-search').toLowerCase();
        if (text.includes(query)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // ADD TASK BUTTON DEMO
  if (addTaskBtn) {
    addTaskBtn.addEventListener('click', () => {
      alert('✓ New Task modal would open here.');
    });
  }

  // REMOVED: Custom active state toggle via JS to allow native HTML page redirection.
  
  // MAKE NOTIFICATION BELL CLICKABLE
  const notifBtn = document.querySelector('.icon-btn[title="Notifications"]');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => {
      alert('🔔 You have 3 new notifications!');
    });
  }

  // REDIRECT TO PROFILE ON AVATAR CLICK
  const profileAvatar = document.querySelector('.profile-avatar');
  if (profileAvatar) {
    profileAvatar.addEventListener('click', () => {
      window.location.href = 'profile.html';
    });
  }
});
