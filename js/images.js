/* ============================================
   IMAGE MAPPING SYSTEM
   Central configuration for all site images
   ============================================ */

const SiteImages = {
  hero: {
    main: 'assets/images/hero/hero-blackpink.jpg',
    fallback: 'linear-gradient(135deg, #1a1a1a 0%, #333 50%, #1a1a1a 100%)'
  },

  members: {
    jisoo: {
      image: 'assets/images/members/jisoo.jpg',
      color: '#ff6b9d',
      fallback: 'linear-gradient(135deg, #ff6b9d33, #ff6b9d11)'
    },
    jennie: {
      image: 'assets/images/members/jennie.jpg',
      color: '#ff4081',
      fallback: 'linear-gradient(135deg, #ff408133, #ff408111)'
    },
    rose: {
      image: 'assets/images/members/rose.jpg',
      color: '#f48fb1',
      fallback: 'linear-gradient(135deg, #f48fb133, #f48fb111)'
    },
    lisa: {
      image: 'assets/images/members/lisa.jpg',
      color: '#e91e63',
      fallback: 'linear-gradient(135deg, #e91e6333, #e91e6311)'
    }
  },

  albums: {
    'the-album': {
      image: 'assets/images/albums/the-album.jpg',
      color: '#e91e63'
    },
    'born-pink': {
      image: 'assets/images/albums/born-pink.jpg',
      color: '#ff1744'
    },
    'square-up': {
      image: 'assets/images/albums/square-up.jpg',
      color: '#ff4081'
    },
    'kill-this-love': {
      image: 'assets/images/albums/kill-this-love.jpg',
      color: '#f50057'
    },
    'square-one': {
      image: 'assets/images/albums/square-one.jpg',
      color: '#880e4f'
    },
    'square-two': {
      image: 'assets/images/albums/square-two.jpg',
      color: '#ad1457'
    },
    'as-if-its-your-last': {
      image: 'assets/images/albums/last.jpg',
      color: '#c2185b'
    },
    'pink-venom': {
      image: 'assets/images/albums/pink-venom.jpg',
      color: '#d81b60'
    },
    'shut-down': {
      image: 'assets/images/albums/shut-down.jpg',
      color: '#e91e63'
    }
  },

  gallery: {
    g1: { image: 'assets/images/gallery/g1.jpg', color: '#e91e63' },
    g2: { image: 'assets/images/gallery/g2.jpg', color: '#ff4081' },
    g3: { image: 'assets/images/gallery/g3.jpg', color: '#ff6b9d' },
    g4: { image: 'assets/images/gallery/g4.jpg', color: '#f48fb1' },
    g5: { image: 'assets/images/gallery/g5.jpg', color: '#ec407a' },
    g6: { image: 'assets/images/gallery/g6.jpg', color: '#ff4081' },
    g7: { image: 'assets/images/gallery/g7.jpg', color: '#d81b60' },
    g8: { image: 'assets/images/gallery/g8.jpg', color: '#c2185b' },
    g9: { image: 'assets/images/gallery/g9.jpg', color: '#ad1457' },
    g10: { image: 'assets/images/gallery/g10.jpg', color: '#f48fb1' },
    g11: { image: 'assets/images/gallery/g11.jpg', color: '#e91e63' },
    g12: { image: 'assets/images/gallery/g12.jpg', color: '#ff1744' },
    g13: { image: 'assets/images/gallery/g13.jpg', color: '#d500f9' },
    g14: { image: 'assets/images/gallery/g14.jpg', color: '#880e4f' },
    g15: { image: 'assets/images/gallery/g15.jpg', color: '#ff6b9d' },
    g16: { image: 'assets/images/gallery/g16.jpg', color: '#f50057' }
  },

  join: {
    main: 'assets/images/join/join-blink.jpg',
    community: 'assets/images/join/join-community.jpg',
    fallback: 'linear-gradient(135deg, #ff6b9d22, #ff6b9d11)'
  }
};

// Helper function to get image with fallback
function getImageSrc(imagePath, fallbackGradient) {
  return imagePath || fallbackGradient;
}

// Image error handler
function handleImageError(img, fallbackColor, fallbackText) {
  if (!img || img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  
  const parent = img.parentElement;
  if (parent) {
    img.style.display = 'none';
    
    let placeholder = parent.querySelector('.placeholder-img');
    if (!placeholder) {
      placeholder = document.createElement('div');
      placeholder.className = 'placeholder-img';
      placeholder.style.display = 'flex';
      placeholder.style.background = `linear-gradient(135deg, ${fallbackColor}44, ${fallbackColor}22)`;
      placeholder.innerHTML = fallbackText || '📷';
      parent.appendChild(placeholder);
    } else {
      placeholder.style.display = 'flex';
    }
  }
}

// Auto-attach error handlers to all images
function initImageFallbacks() {
  document.querySelectorAll('img[data-fallback-color]').forEach(img => {
    img.addEventListener('error', function() {
      handleImageError(this, this.dataset.fallbackColor, this.dataset.fallbackText || '📷');
    });
    // Check if already loaded
    if (img.complete && img.naturalWidth === 0) {
      handleImageError(img, img.dataset.fallbackColor, img.dataset.fallbackText || '📷');
    }
  });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', initImageFallbacks);
