// script.js - Dashboard interactions and search
// Beginner-friendly JS with comments

document.addEventListener('DOMContentLoaded', function(){
  const pageSearch = document.getElementById('pageSearch');
  const pageSearchBtn = document.getElementById('pageSearchBtn');
  const navSearch = document.getElementById('navSearch');
  const navSearchBtn = document.getElementById('navSearchBtn');
  const dashboardGrid = document.getElementById('dashboardGrid');

  // Filter cards and list items by query text
  function performSearch(query){
    const q = String(query || '').trim().toLowerCase();

    // If empty, show everything
    if(!q){
      document.querySelectorAll('[data-search], [data-search-item]').forEach(el => el.classList.remove('hidden-by-search'));
      return;
    }

    // Search container-level elements (cards)
    document.querySelectorAll('[data-search]').forEach(card => {
      const text = (card.getAttribute('data-search') || '') + ' ' + card.innerText;
      if(text.toLowerCase().includes(q)) card.classList.remove('hidden-by-search');
      else card.classList.add('hidden-by-search');
    });

    // Also search items inside lists (announcements / quick links)
    document.querySelectorAll('[data-search-item]').forEach(item => {
      const text = item.innerText || item.value || '';
      if(text.toLowerCase().includes(q)) item.classList.remove('hidden-by-search');
      else item.classList.add('hidden-by-search');
    });
  }

  // Bind search buttons
  pageSearchBtn.addEventListener('click', () => performSearch(pageSearch.value));
  navSearchBtn.addEventListener('click', () => performSearch(navSearch.value));

  // Bind enter key for page search
  pageSearch.addEventListener('keydown', (e)=>{ if(e.key === 'Enter'){ performSearch(pageSearch.value); } });
  navSearch.addEventListener('keydown', (e)=>{ if(e.key === 'Enter'){ performSearch(navSearch.value); } });

  // Example of a small dynamic interaction: clicking a quick link opens a modal-like alert
  document.querySelectorAll('.quick-link').forEach(link => {
    link.addEventListener('click', (e)=>{
      e.preventDefault();
      const label = link.innerText || 'Link';
      // Simple interaction for demo - replace with real navigation in real app
      alert(label + ' clicked — this would open the corresponding page.');
    });
  });

  // Expose performSearch to window for debugging (optional)
  window.performDashboardSearch = performSearch;
});
