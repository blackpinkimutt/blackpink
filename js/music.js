/* ============================================
   MUSIC PLAYER MODULE
   Circular FAB + expandable panel
   ============================================ */

const MusicPlayer = (() => {
  /* --- Playlist Data (unchanged) --- */
  const playlist = [
    { title: 'DDU-DU DDU-DU', artist: 'BLACKPINK', src: 'assets/music/track-1.mp3' },
    { title: 'Kill This Love', artist: 'BLACKPINK', src: 'assets/music/track-2.mp3' },
    { title: 'How You Like That', artist: 'BLACKPINK', src: 'assets/music/track-3.mp3' },
    { title: 'BOOMBAYAH', artist: 'BLACKPINK', src: 'assets/music/track-4.mp3' },
    { title: 'Lovesick Girls', artist: 'BLACKPINK', src: 'assets/music/track-5.mp3' },
    { title: 'Pink Venom', artist: 'BLACKPINK', src: 'assets/music/track-6.mp3' },
    { title: 'Shut Down', artist: 'BLACKPINK', src: 'assets/music/track-7.mp3' },
    { title: "As If It's Your Last", artist: 'BLACKPINK', src: 'assets/music/track-8.mp3' }
  ];

  let audio = null;
  let currentIndex = 0;
  let isPlaying = false;
  let isPanelOpen = false;
  let isInitialized = false;

  // SVG icons
  const ICONS = {
    music: '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    play: '<svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="none"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" fill="currentColor" stroke="none"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>',
    next: '<svg viewBox="0 0 24 24"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>',
    volume: '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    mute: '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
  };

  function init() {
    // Prevent duplicate initialization
    if (isInitialized) return;
    isInitialized = true;

    audio = new Audio();
    audio.volume = 0.5;
    audio.preload = 'metadata';

    // Ensure FAB and panel exist
    createDOM();

    // Cache elements
    cacheElements();

    // Setup event listeners (only once)
    setupEventListeners();

    // Load saved volume
    loadSavedVolume();

    // Ensure panel is closed by default
    closePanel();
  }

  function createDOM() {
    // Check if FAB already exists
    if (document.querySelector('.music-player-fab')) return;

    // Create FAB button
    const fab = document.createElement('button');
    fab.className = 'music-player-fab';
    fab.setAttribute('aria-label', 'Open music player');
    fab.innerHTML = ICONS.music;
    fab.addEventListener('click', togglePanel);
    document.body.appendChild(fab);

    // Create panel
    const panel = document.createElement('div');
    panel.className = 'music-player-panel';
    panel.innerHTML = `
      <div class="player-panel-header">
        <div class="player-panel-cover">${ICONS.music}</div>
        <div class="player-panel-info">
          <div class="player-panel-title">No track selected</div>
          <div class="player-panel-artist">BLACKPINK</div>
        </div>
      </div>
      <div class="player-panel-controls">
        <button class="player-panel-btn player-prev-btn" aria-label="Previous track">${ICONS.prev}</button>
        <button class="player-panel-btn play-pause" aria-label="Play/Pause">${ICONS.play}</button>
        <button class="player-panel-btn player-next-btn" aria-label="Next track">${ICONS.next}</button>
      </div>
      <div class="player-panel-progress">
        <div class="player-panel-progress-bar">
          <div class="player-panel-progress-fill"></div>
        </div>
        <div class="player-panel-time">
          <span class="player-current-time">0:00</span>
          <span class="player-total-time">0:00</span>
        </div>
      </div>
      <div class="player-panel-volume">
        <button class="player-panel-btn player-mute-btn" aria-label="Mute/Unmute">${ICONS.volume}</button>
        <input type="range" class="volume-slider" min="0" max="1" step="0.01" value="0.5" aria-label="Volume">
      </div>
    `;
    document.body.appendChild(panel);

    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
      if (isPanelOpen && !e.target.closest('.music-player-panel') && !e.target.closest('.music-player-fab')) {
        closePanel();
      }
    });

    // Close panel on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isPanelOpen) {
        closePanel();
      }
    });
  }

  let els = {};

  function cacheElements() {
    els = {
      fab: document.querySelector('.music-player-fab'),
      panel: document.querySelector('.music-player-panel'),
      playBtn: document.querySelector('.play-pause'),
      prevBtn: document.querySelector('.player-prev-btn'),
      nextBtn: document.querySelector('.player-next-btn'),
      muteBtn: document.querySelector('.player-mute-btn'),
      title: document.querySelector('.player-panel-title'),
      artist: document.querySelector('.player-panel-artist'),
      progressFill: document.querySelector('.player-panel-progress-fill'),
      progressContainer: document.querySelector('.player-panel-progress-bar'),
      currentTime: document.querySelector('.player-current-time'),
      totalTime: document.querySelector('.player-total-time'),
      volumeSlider: document.querySelector('.player-panel-volume .volume-slider'),
      cover: document.querySelector('.player-panel-cover')
    };
  }

  function setupEventListeners() {
    // Play/Pause
    if (els.playBtn) els.playBtn.addEventListener('click', togglePlay);

    // Previous/Next
    if (els.prevBtn) els.prevBtn.addEventListener('click', prevTrack);
    if (els.nextBtn) els.nextBtn.addEventListener('click', nextTrack);

    // Mute
    if (els.muteBtn) els.muteBtn.addEventListener('click', toggleMute);

    // Progress bar click
    if (els.progressContainer) els.progressContainer.addEventListener('click', seekTo);

    // Volume slider
    if (els.volumeSlider) els.volumeSlider.addEventListener('input', changeVolume);

    // Audio events
    if (audio) {
      audio.addEventListener('timeupdate', updateProgress);
      audio.addEventListener('loadedmetadata', updateDuration);
      audio.addEventListener('ended', handleTrackEnd);
      audio.addEventListener('error', handleAudioError);
    }
  }

  function togglePanel() {
    if (isPanelOpen) {
      closePanel();
    } else {
      openPanel();
    }
  }

  function openPanel() {
    isPanelOpen = true;
    els.panel.classList.add('active');
    els.fab.setAttribute('aria-label', 'Close music player');
  }

  function closePanel() {
    isPanelOpen = false;
    if (els.panel) els.panel.classList.remove('active');
    if (els.fab) els.fab.setAttribute('aria-label', 'Open music player');
  }

  function togglePlay() {
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
    } else {
      audio.src = playlist[currentIndex].src;
      audio.play().then(() => {
        isPlaying = true;
        updatePlayButton();
        updateFABState();
      }).catch(() => {
        ToastManager.show('Audio file not available');
      });
    }
    updatePlayButton();
  }

  function nextTrack() {
    currentIndex = (currentIndex + 1) % playlist.length;
    loadTrack();
    if (isPlaying) {
      audio.play().catch(() => {});
    }
  }

  function prevTrack() {
    currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    loadTrack();
    if (isPlaying) {
      audio.play().catch(() => {});
    }
  }

  function loadTrack() {
    audio.src = playlist[currentIndex].src;
    audio.load();
    updateTrackInfo();
  }

  function updateTrackInfo() {
    const track = playlist[currentIndex];
    if (els.title) els.title.textContent = track.title;
    if (els.artist) els.artist.textContent = track.artist;
  }

  function updatePlayButton() {
    if (els.playBtn) {
      els.playBtn.innerHTML = isPlaying ? ICONS.pause : ICONS.play;
      els.playBtn.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
    }
  }

  function updateFABState() {
    if (els.fab) {
      els.fab.classList.toggle('playing', isPlaying);
    }
  }

  function updateProgress() {
    if (audio.duration && els.progressFill) {
      const progress = (audio.currentTime / audio.duration) * 100;
      els.progressFill.style.width = progress + '%';
    }
    if (els.currentTime) {
      els.currentTime.textContent = Utils.formatTime(audio.currentTime || 0);
    }
  }

  function updateDuration() {
    if (els.totalTime && audio.duration) {
      els.totalTime.textContent = Utils.formatTime(audio.duration);
    }
  }

  function seekTo(e) {
    if (!audio.duration) return;
    const rect = els.progressContainer.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = Math.max(0, Math.min(percent * audio.duration, audio.duration));
  }

  function changeVolume(e) {
    const vol = parseFloat(e.target.value);
    audio.volume = vol;
    localStorage.setItem('bp-volume', vol);
    updateMuteIcon();
  }

  function toggleMute() {
    audio.muted = !audio.muted;
    updateMuteIcon();
  }

  function updateMuteIcon() {
    if (els.muteBtn) {
      els.muteBtn.innerHTML = (audio.muted || audio.volume === 0) ? ICONS.mute : ICONS.volume;
    }
  }

  function loadSavedVolume() {
    const saved = localStorage.getItem('bp-volume');
    if (saved !== null) {
      audio.volume = parseFloat(saved);
      if (els.volumeSlider) {
        els.volumeSlider.value = audio.volume;
      }
    }
    updateMuteIcon();
  }

  function handleTrackEnd() {
    nextTrack();
    audio.play().catch(() => {});
  }

  function handleAudioError() {
    ToastManager.show('Audio not available, skipping...');
    setTimeout(() => nextTrack(), 1000);
  }

  function getPlaylist() { return playlist; }
  function getCurrentTrack() { return playlist[currentIndex]; }

  return { init, togglePlay, nextTrack, prevTrack, getPlaylist, getCurrentTrack };
})();

document.addEventListener('DOMContentLoaded', () => {
  MusicPlayer.init();
});
