// script.js - implements UI interactions: contact modal, favorites, filters, map, carousel, PDF export
document.addEventListener('DOMContentLoaded', function () {
  // Basic elements
  const modalEl = document.getElementById('contactModal');
  const modalTitle = document.getElementById('modalPropertyTitle');
  const modalAddress = document.getElementById('modalPropertyAddress');
  const modalPrice = document.getElementById('modalPropertyPrice');
  const visitInput = document.getElementById('visitInput');
  const mailtoBtn = document.getElementById('mailtoBtn');
  const exportPdfBtn = document.getElementById('exportPdfBtn');
  const carouselModal = new bootstrap.Modal(document.getElementById('carouselModal'));
  const carouselInner = document.getElementById('carouselInner');

  const bsModal = new bootstrap.Modal(modalEl);

  // Controls
  const neighborhoodFilter = document.getElementById('neighborhoodFilter');
  const sortSelect = document.getElementById('sortSelect');
  const currencyINR = document.getElementById('currencyINR');
  const currencyUSD = document.getElementById('currencyUSD');
  const viewFavorites = document.getElementById('viewFavorites');

  // Currency settings
  let currency = 'INR';
  const conversionRate = 82; // 1 USD = 82 INR (static rate)

  // Build property list
  const cards = Array.from(document.querySelectorAll('.property-card'));
  const properties = cards.map((card, idx) => {
    const col = card.closest('.col-12');
    const title = card.querySelector('.card-title').textContent.trim();
    const address = card.querySelector('.card-text').textContent.trim();
    const priceEl = card.querySelector('.price');
    const priceNumber = parseInt(priceEl.dataset.priceNumber, 10) || 0;
    const neighborhood = (card.querySelector('small') && card.querySelector('small').textContent.trim()) || 'Unknown';
    const img = card.querySelector('img');
    return {card, col, title, address, priceEl, priceNumber, neighborhood, img, idx};
  });

  // Favorites (localStorage)
  const favKey = 'dreamhome-favorites';
  const loadFavorites = () => JSON.parse(localStorage.getItem(favKey) || '[]');
  const saveFavorites = (arr) => localStorage.setItem(favKey, JSON.stringify(arr));
  const favorites = new Set(loadFavorites());

  // Initialize favorite buttons
  cards.forEach(card => {
    const btn = card.querySelector('.fav-btn');
    const title = card.querySelector('.card-title').textContent.trim();
    if (favorites.has(title)) btn.classList.add('favorited');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const name = title;
      if (favorites.has(name)) { favorites.delete(name); btn.classList.remove('favorited'); }
      else { favorites.add(name); btn.classList.add('favorited'); }
      saveFavorites(Array.from(favorites));
    });
  });

  // Filter & Sort handlers
  function applyFilters() {
    const neighborhood = neighborhoodFilter.value;
    const sortMode = sortSelect.value;
    let list = properties.slice();
    if (neighborhood !== 'all') list = list.filter(p => p.neighborhood === neighborhood);
    // If viewing favorites
    if (viewFavorites.dataset.show === '1') list = list.filter(p => favorites.has(p.title));
    // Sort
    if (sortMode === 'price-asc') list.sort((a,b)=>a.priceNumber-b.priceNumber);
    if (sortMode === 'price-desc') list.sort((a,b)=>b.priceNumber-a.priceNumber);
    // Show/hide accordingly
    properties.forEach(p => p.col.style.display = 'none');
    list.forEach(p => p.col.style.display = 'block');
  }

  neighborhoodFilter.addEventListener('change', applyFilters);
  sortSelect.addEventListener('change', applyFilters);

  // Currency toggle
  function formatCurrency(num, cur) {
    if (cur === 'INR') return '₹' + Number(num).toLocaleString('en-IN');
    const usd = (num / conversionRate);
    return '$' + usd.toFixed(2).toLocaleString('en-US');
  }
  function updatePrices() {
    properties.forEach(p => { p.priceEl.textContent = formatCurrency(p.priceNumber, currency); });
  }
  currencyINR.addEventListener('click', ()=>{ currency='INR'; currencyINR.classList.add('active'); currencyUSD.classList.remove('active'); updatePrices(); });
  currencyUSD.addEventListener('click', ()=>{ currency='USD'; currencyUSD.classList.add('active'); currencyINR.classList.remove('active'); updatePrices(); });

  // View Favorites toggle
  viewFavorites.addEventListener('click', ()=>{
    if (viewFavorites.dataset.show === '1') { viewFavorites.dataset.show='0'; viewFavorites.textContent='View Favorites'; }
    else { viewFavorites.dataset.show='1'; viewFavorites.textContent='Show All'; }
    applyFilters();
  });

  // Initialize prices and filters
  updatePrices(); applyFilters();

  // Contact modal wiring (open with property data)
  document.querySelectorAll('.contact-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const title = this.dataset.title || 'Property';
      const address = this.dataset.address || '';
      const price = this.dataset.price || '';
      modalTitle.textContent = title;
      modalAddress.textContent = address;
      modalPrice.textContent = price;
      // Clear form inputs
      document.getElementById('inquiryForm').reset();
      visitInput.value = '';
      bsModal.show();
    });
  });

  // Mailto button: open user's email client prefilled
  mailtoBtn.addEventListener('click', ()=>{
    const subject = encodeURIComponent('Inquiry about ' + modalTitle.textContent);
    const body = encodeURIComponent(`I am interested in ${modalTitle.textContent}\nAddress: ${modalAddress.textContent}\nPrice: ${modalPrice.textContent}\n\n` + document.getElementById('messageInput').value || '');
    window.open(`mailto:?subject=${subject}&body=${body}`);
  });

  // Export PDF via jsPDF
  exportPdfBtn.addEventListener('click', ()=>{
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(modalTitle.textContent, 14, 20);
    doc.setFontSize(11);
    doc.text('Address: ' + modalAddress.textContent, 14, 32);
    doc.text('Price: ' + modalPrice.textContent, 14, 40);
    doc.text('Message: ' + (document.getElementById('messageInput').value || '-'), 14, 52);
    doc.save((modalTitle.textContent || 'property') + '.pdf');
  });

  // Form submit: simulate save and optionally store visit
  document.getElementById('inquiryForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();
    const visit = visitInput.value || '';
    // Save visit requests to localStorage
    const key = 'dreamhome-visits';
    const visits = JSON.parse(localStorage.getItem(key) || '[]');
    visits.push({property: modalTitle.textContent, name, email, message, visit, time: new Date().toISOString()});
    localStorage.setItem(key, JSON.stringify(visits));
    bsModal.hide();
    const alertBox = document.createElement('div');
    alertBox.className = 'alert alert-success position-fixed top-0 end-0 m-4 shadow-lg';
    alertBox.style.zIndex = 1080;
    alertBox.innerHTML = `<strong>Inquiry saved!</strong> We saved your request.`;
    document.body.appendChild(alertBox);
    setTimeout(()=>alertBox.remove(),3000);
    document.getElementById('inquiryForm').reset();
  });

  // Carousel: open image in carousel modal when clicking card image
  cards.forEach((card)=>{
    const img = card.querySelector('img');
    img.style.cursor='pointer';
    img.addEventListener('click', ()=>{
      // build carousel inner with single image (could be extended to multiple)
      carouselInner.innerHTML = `<div class="carousel-item active"><img src="${img.src}" class="d-block w-100" alt=""></div>`;
      carouselModal.show();
    });
  });

  // Map feature removed

});
