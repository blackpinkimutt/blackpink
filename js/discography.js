/* ============================================
   DISCOGRAPHY MODULE
   ============================================ */

const DiscographyModule = (() => {
  const albums = [
    {
      id: 'the-album',
      title: 'THE ALBUM',
      year: 2020,
      type: 'Album',
      image: 'assets/images/albums/the-album.jpg',
      color: '#e91e63',
      tracks: [
        'How You Like That',
        'Ice Cream (with Selena Gomez)',
        'Pretty Savage',
        'Bet You Wanna (with Cardi B)',
        'Lovesick Girls',
        'Crazy Over You',
        'Love To Hate Me',
        'You Never Know'
      ]
    },
    {
      id: 'born-pink',
      title: 'BORN PINK',
      year: 2022,
      type: 'Album',
      image: 'assets/images/albums/born-pink.jpg',
      color: '#ff1744',
      tracks: [
        'Pink Venom',
        'Shut Down',
        'Typa Girl',
        'Yeah Yeah Yeah',
        'Hard to Love',
        'The Happiest Girl',
        'Tally',
        'Ready for Love'
      ]
    },
    {
      id: 'square-up',
      title: 'SQUARE UP',
      year: 2018,
      type: 'EP',
      image: 'assets/images/albums/square-up.jpg',
      color: '#ff4081',
      tracks: [
        'DDU-DU DDU-DU',
        'Forever Young',
        'Really',
        'See U Later'
      ]
    },
    {
      id: 'kill-this-love',
      title: 'KILL THIS LOVE',
      year: 2019,
      type: 'EP',
      image: 'assets/images/albums/kill-this-love.jpg',
      color: '#f50057',
      tracks: [
        'Kill This Love',
        'Don\'t Know What To Do',
        'Kick It',
        'Hope Not',
        'DDU-DU DDU-DU (Remix)'
      ]
    },
    {
      id: 'square-one',
      title: 'SQUARE ONE',
      year: 2016,
      type: 'Single',
      image: 'assets/images/albums/square-one.jpg',
      color: '#880e4f',
      tracks: [
        'BOOMBAYAH',
        'Whistle'
      ]
    },
    {
      id: 'square-two',
      title: 'SQUARE TWO',
      year: 2016,
      type: 'Single',
      image: 'assets/images/albums/square-two.jpg',
      color: '#ad1457',
      tracks: [
        'Playing with Fire',
        'Stay',
        'Whistle (Acoustic Ver.)'
      ]
    },
    {
      id: 'as-if-its-your-last',
      title: 'As If It\'s Your Last',
      year: 2017,
      type: 'Single',
      image: 'assets/images/albums/last.jpg',
      color: '#c2185b',
      tracks: [
        'As If It\'s Your Last'
      ]
    },
    {
      id: 'pink-venom',
      title: 'Pink Venom',
      year: 2022,
      type: 'Single',
      image: 'assets/images/albums/pink-venom.jpg',
      color: '#d81b60',
      tracks: [
        'Pink Venom'
      ]
    },
    {
      id: 'shut-down',
      title: 'Shut Down',
      year: 2022,
      type: 'Single',
      image: 'assets/images/albums/shut-down.jpg',
      color: '#e91e63',
      tracks: [
        'Shut Down'
      ]
    }
  ];

  let currentFilter = 'All';
  let searchQuery = '';

  function init() {
    renderAlbums();
    setupFilters();
    setupSearch();
    setupAlbumClick();
  }

  function renderAlbums() {
    const grid = document.getElementById('albums-grid');
    if (!grid) return;

    const filtered = albums.filter(album => {
      const matchType = currentFilter === 'All' || album.type === currentFilter;
      const matchSearch = searchQuery === '' || 
        album.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        album.year.toString().includes(searchQuery);
      return matchType && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">🎵</div>
          <p class="empty-state-text">No albums found matching your criteria.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map((album, index) => `
      <div class="card album-card reveal" data-album="${album.id}" style="transition-delay: ${index * 0.05}s">
        <div class="card-image">
          <img src="${album.image}" 
               alt="${album.title} - BLACKPINK" 
               loading="lazy"
               data-fallback-color="${album.color}"
               data-fallback-text="${album.title}"
               onerror="handleImageError(this, '${album.color}', '${album.title}')"
          />
          <div class="placeholder-img" style="display:none; background: linear-gradient(135deg, ${album.color}44, ${album.color}22);">
            <div style="text-align:center;">
              <div style="font-size:2rem; margin-bottom:4px;">🎵</div>
              <div style="font-size:1rem;">${album.title}</div>
            </div>
          </div>
          <div class="card-overlay">
            <span class="card-overlay-text">View Details →</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${album.title}</h3>
          <p class="card-desc">${album.year} · ${album.type}</p>
          <span class="album-card card-tag">${album.tracks.length} tracks</span>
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
        renderAlbums();
      });
    });
  }

  function setupSearch() {
    const searchInput = document.getElementById('discography-search');
    if (searchInput) {
      searchInput.addEventListener('input', Utils.debounce((e) => {
        searchQuery = e.target.value;
        renderAlbums();
      }, 300));
    }
  }

  function setupAlbumClick() {
    const grid = document.getElementById('albums-grid');
    if (!grid) return;

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.album-card');
      if (card) {
        const albumId = card.dataset.album;
        openAlbumModal(albumId);
      }
    });
  }

  function openAlbumModal(albumId) {
    const album = albums.find(a => a.id === albumId);
    if (!album) return;

    const modalContent = document.querySelector('#album-modal .modal');
    if (!modalContent) return;

    modalContent.innerHTML = `
      <button class="modal-close" onclick="ModalManager.close()" aria-label="Close modal"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
      <div class="modal-album-grid">
        <div style="aspect-ratio: 1/1; overflow: hidden;">
          <img src="${album.image}" 
               alt="${album.title}" 
               style="width:100%; height:100%; object-fit:cover;"
               data-fallback-color="${album.color}"
               onerror="handleImageError(this, '${album.color}', '${album.title}')"
          />
          <div class="placeholder-img" style="display:none; background: linear-gradient(135deg, ${album.color}44, ${album.color}22); font-size:3rem; width:100%; height:100%;">
            🎵
          </div>
        </div>
        <div style="padding: 32px;">
          <span style="display:inline-block; padding: 4px 12px; background: var(--accent); color: #fff; border-radius: 20px; font-size: 0.7rem; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 12px;">${album.type}</span>
          <h2 style="font-size: 2rem; margin-bottom: 4px;">${album.title}</h2>
          <p style="color: var(--text-secondary); margin-bottom: 24px;">${album.year} · BLACKPINK</p>
          <p class="meta-label" style="margin-bottom: 12px;">Tracklist (${album.tracks.length} tracks)</p>
          <ol style="list-style: none; padding: 0; counter-reset: track;">
            ${album.tracks.map((track, i) => `
              <li style="padding: 10px 0; border-bottom: 1px solid var(--border-light); font-size: 0.9rem; color: var(--text-secondary); display: flex; align-items: center; gap: 12px; counter-increment: track;">
                <span style="width: 24px; height: 24px; border-radius: 50%; background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center; font-size: 0.7rem; color: var(--text-tertiary); flex-shrink: 0;">${i + 1}</span>
                ${track}
              </li>
            `).join('')}
          </ol>
        </div>
      </div>
    `;

    ModalManager.open('album-modal');
  }

  function getAlbums() {
    return albums;
  }

  return { init, getAlbums };
})();

document.addEventListener('DOMContentLoaded', () => {
  DiscographyModule.init();
});
