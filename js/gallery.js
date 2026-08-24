/* ============================================
   GALLERY MODULE
   ============================================ */

const GalleryModule = (() => {
  const galleryItems = [
    { id: 1, title: 'Bangkok Concert', category: 'Performance', image: 'assets/images/gallery/g1.jpg', color: '#e91e63' },
    { id: 2, title: 'UNICEF Walking Festival', category: 'Moments', image: 'assets/images/gallery/g2.jpg', color: '#ff4081' },
    { id: 3, title: 'Pink Carpet Event', category: 'Moments', image: 'assets/images/gallery/g3.jpg', color: '#ff6b9d' },
    { id: 4, title: 'Amsterdam Concert', category: 'Performance', image: 'assets/images/gallery/g4.jpg', color: '#f48fb1' },
    { id: 5, title: 'Born Pink Tour LA', category: 'Performance', image: 'assets/images/gallery/g5.jpg', color: '#ec407a' },
    { id: 6, title: 'The Show 2024', category: 'Performance', image: 'assets/images/gallery/g6.jpg', color: '#ff4081' },
    { id: 7, title: 'Korea Music Festival', category: 'Performance', image: 'assets/images/gallery/g7.jpg', color: '#d81b60' },
    { id: 8, title: 'Lisa - Bulgari Event', category: 'Members', image: 'assets/images/gallery/g8.jpg', color: '#c2185b' },
    { id: 9, title: 'Jennie Portrait', category: 'Members', image: 'assets/images/gallery/g9.jpg', color: '#ad1457' },
    { id: 10, title: 'Jisoo at KBS Radio', category: 'Members', image: 'assets/images/gallery/g10.jpg', color: '#f48fb1' },
    { id: 11, title: 'Rosé at Rimowa Event', category: 'Members', image: 'assets/images/gallery/g11.jpg', color: '#e91e63' },
    { id: 12, title: 'Jisoo at Cartier Event', category: 'Moments', image: 'assets/images/gallery/g12.jpg', color: '#ff1744' },
    { id: 13, title: 'Lisa Manoban', category: 'Members', image: 'assets/images/gallery/g13.jpg', color: '#d500f9' },
    { id: 14, title: 'Jennie - November 2023', category: 'Members', image: 'assets/images/gallery/g14.jpg', color: '#880e4f' },
    { id: 15, title: 'Rosé Fan Signing', category: 'Moments', image: 'assets/images/gallery/g15.jpg', color: '#ff6b9d' },
    { id: 16, title: 'Lisa Airport Departure', category: 'Moments', image: 'assets/images/gallery/g16.jpg', color: '#f50057' }
  ];

  let currentFilter = 'All';
  let lightboxIndex = 0;
  let filteredItems = [...galleryItems];

  function init() {
    renderGallery();
    setupFilters();
    setupLightbox();
    setupKeyboard();
  }

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    filteredItems = galleryItems.filter(item => {
      return currentFilter === 'All' || item.category === currentFilter;
    });

    if (filteredItems.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">📸</div>
          <p class="empty-state-text">No photos found in this category.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filteredItems.map((item, index) => `
      <div class="gallery-item reveal" data-index="${index}" style="transition-delay: ${index * 0.03}s">
        <img src="${item.image}" 
             alt="${item.title}" 
             loading="lazy"
             data-fallback-color="${item.color}"
             data-fallback-text="${item.title}"
             onerror="handleImageError(this, '${item.color}', '${item.title}')"
        />
        <div class="placeholder-img" style="display:none; background: linear-gradient(135deg, ${item.color}44, ${item.color}22);">
          <div style="text-align:center;">
            <div style="font-size:1.5rem; margin-bottom:4px;">📷</div>
            <div style="font-size:0.8rem;">${item.title}</div>
          </div>
        </div>
        <div class="gallery-overlay">
          <div class="gallery-overlay-icon">🔍</div>
          <span class="gallery-overlay-text">${item.title}</span>
        </div>
      </div>
    `).join('');

    // Re-observe for reveal
    if (typeof RevealOnScroll !== 'undefined') {
      RevealOnScroll.init();
    }
  }

  function setupFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentFilter = tab.dataset.filter;
        renderGallery();
      });
    });
  }

  function setupLightbox() {
    const grid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('gallery-lightbox');
    if (!grid || !lightbox) return;

    grid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (item) {
        lightboxIndex = parseInt(item.dataset.index);
        openLightbox();
      }
    });

    // Close button
    lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);

    // Nav buttons
    lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => navigateLightbox(-1));
    lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => navigateLightbox(1));

    // Click overlay to close
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  function openLightbox() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox) return;

    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox) return;

    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function navigateLightbox(direction) {
    lightboxIndex = (lightboxIndex + direction + filteredItems.length) % filteredItems.length;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox) return;

    const item = filteredItems[lightboxIndex];
    const content = lightbox.querySelector('.lightbox-content');
    const counter = lightbox.querySelector('.lightbox-counter');

    if (content) {
      content.innerHTML = `
        <img src="${item.image}" 
             alt="${item.title}"
             onerror="handleImageError(this, '${item.color}', '${item.title}')"
        />
        <div class="placeholder-img" style="display:none; width:600px; height:400px; background:linear-gradient(135deg, ${item.color}44, ${item.color}22); border-radius:8px; align-items:center; justify-content:center; color:rgba(255,255,255,0.7); font-size:1.2rem;">${item.title}</div>
      `;
    }

    if (counter) {
      counter.textContent = `${lightboxIndex + 1} / ${filteredItems.length}`;
    }
  }

  function setupKeyboard() {
    document.addEventListener('keydown', (e) => {
      const lightbox = document.getElementById('gallery-lightbox');
      if (!lightbox || !lightbox.classList.contains('active')) return;

      switch (e.key) {
        case 'Escape':
          closeLightbox();
          break;
        case 'ArrowLeft':
          navigateLightbox(-1);
          break;
        case 'ArrowRight':
          navigateLightbox(1);
          break;
      }
    });
  }

  function getGalleryItems() {
    return galleryItems;
  }

  return { init, getGalleryItems };
})();

document.addEventListener('DOMContentLoaded', () => {
  GalleryModule.init();
});
