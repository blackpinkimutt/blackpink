/* ============================================
   MUSIC PLAYER v3 — YouTube IFrame API
   Fixed loading + Autoplay support
   ============================================ */

const MusicPlayer = (() => {
  /* --- Playlist Data with YouTube Video IDs --- */
  const playlist = [
    { title: 'DDU-DU DDU-DU',       artist: 'BLACKPINK', ytId: 'IHNzOHi8sJs',    cover: 'assets/images/gallery/g6.jpg',   color: '#ff4081' },
    { title: 'Kill This Love',       artist: 'BLACKPINK', ytId: '2S24-y0Ij3Y',    cover: 'assets/images/gallery/g5.jpg',   color: '#f50057' },
    { title: 'How You Like That',    artist: 'BLACKPINK', ytId: 'ioNng23DkIM',    cover: 'assets/images/gallery/g3.jpg',   color: '#e91e63' },
    { title: 'Lovesick Girls',       artist: 'BLACKPINK', ytId: 'dyRsYk0LyA8',    cover: 'assets/images/gallery/g4.jpg',   color: '#e91e63' },
    { title: 'Shut Down',            artist: 'BLACKPINK', ytId: 'POe9SOEKotk',    cover: 'assets/images/albums/deadline.jpg', color: '#ff1744' },
    { title: 'Pink Venom',           artist: 'BLACKPINK', ytId: 'gQlMMD8auMs',    cover: 'assets/images/albums/blackpink-ep.jpg', color: '#ff1744' },
    { title: 'BOOMBAYAH',            artist: 'BLACKPINK', ytId: 'GwxO7rc6OLw',    cover: 'assets/images/gallery/g1.jpg',   color: '#880e4f' },
    { title: 'Whistle',              artist: 'BLACKPINK', ytId: 'dISNgvVpWlo',    cover: 'assets/images/gallery/g7.jpg',   color: '#880e4f' },
    { title: "As If It's Your Last", artist: 'BLACKPINK', ytId: 'fZykqIbvBxk',    cover: 'assets/images/gallery/g2.jpg',   color: '#c2185b' },
    { title: 'Playing with Fire',    artist: 'BLACKPINK', ytId: '9pdj4iJD08s',    cover: 'assets/images/gallery/g8.jpg',   color: '#ad1457' },
    { title: 'Stay',                 artist: 'BLACKPINK', ytId: 'FzVR_fymZw4',    cover: 'assets/images/gallery/g10.jpg',  color: '#ad1457' },
    { title: 'Forever Young',        artist: 'BLACKPINK', ytId: 'Tqa1r2bO5pQ',    cover: 'assets/images/gallery/g9.jpg',   color: '#ff4081' },
    { title: 'Pretty Savage',        artist: 'BLACKPINK', ytId: 'VyT8q4hQwhg',    cover: 'assets/images/gallery/g11.jpg',  color: '#e91e63' },
    { title: "Don't Know What To Do",artist: 'BLACKPINK', ytId: 'zndk_Sj5z4Q',    cover: 'assets/images/gallery/g12.jpg',  color: '#f50057' },
    { title: 'See U Later',          artist: 'BLACKPINK', ytId: 'eXx3sB5bF_0',    cover: 'assets/images/gallery/g13.jpg',  color: '#ff4081' },
    { title: 'Kick It',              artist: 'BLACKPINK', ytId: '6dGz9E3cGIw',    cover: 'assets/images/gallery/g14.jpg',  color: '#f50057' },
    { title: 'Crazy Over You',       artist: 'BLACKPINK', ytId: 'Vh6gEPzvHdQ',    cover: 'assets/images/gallery/g15.jpg',  color: '#e91e63' },
    { title: 'Love To Hate Me',      artist: 'BLACKPINK', ytId: 'tD2EHO5mMXs',    cover: 'assets/images/gallery/g16.jpg',  color: '#e91e63' },
  ];

  /* --- State --- */
  let ytPlayer = null;
  let currentIndex = 0;
  let isPlaying = false;
  let isPanelOpen = false;
  let isInitialized = false;
  let shuffleOn = false;
  let repeatMode = 'off';
  let lastVolume = 50;
  let shuffleHistory = [];
  let progressInterval = null;
  let ytReady = false;
  let autoplayAttempted = false;
  let autoplayWaiting = false;

  /* --- SVG Icons --- */
  const ICONS = {
    music:   '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    play:    '<svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="none"/></svg>',
    pause:   '<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" fill="currentColor" stroke="none"/></svg>',
    prev:    '<svg viewBox="0 0 24 24"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>',
    next:    '<svg viewBox="0 0 24 24"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>',
    volume:  '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    mute:    '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    repeatOff: '<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    repeatOne:'<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/><text x="12" y="15" text-anchor="middle" font-size="8" fill="currentColor" stroke="none" font-weight="bold">1</text></svg>',
    repeatAll:'<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    list:    '<svg viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  };

  let els = {};

  /* ============================================
     INIT
     ============================================ */
  function init() {
    if (isInitialized) return;
    isInitialized = true;

    createDOM();
    cacheElements();
    setupEventListeners();
    loadSavedState();
    updateTrackInfo();
    loadYouTubeAPI();
    setupAutoplay();
  }

  /* ============================================
     AUTOPLAY — wait for first user interaction
     ============================================ */
  function setupAutoplay() {
    // Try to autoplay when user interacts with the page
    const tryAutoplay = () => {
      if (autoplayAttempted) return;
      if (ytReady && ytPlayer && typeof ytPlayer.playVideo === 'function') {
        autoplayAttempted = true;
        autoplayWaiting = false;
        ytPlayer.playVideo().catch(() => {});
      }
    };

    // Listen for any user interaction (click, touch, key)
    const events = ['click', 'touchstart', 'keydown'];
    events.forEach(evt => {
      document.addEventListener(evt, tryAutoplay, { once: false, passive: true });
    });

    // Also try when loading screen hides
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      const observer = new MutationObserver(() => {
        if (loadingScreen.classList.contains('hidden')) {
          autoplayWaiting = true;
          observer.disconnect();
        }
      });
      observer.observe(loadingScreen, { attributes: true, attributeFilter: ['class'] });
    }
  }

  /* ============================================
     YOUTUBE IFRAME API
     ============================================ */
  function loadYouTubeAPI() {
    // Check if API is already loaded
    if (window.YT && window.YT.Player) {
      createYTPlayer();
      return;
    }

    // Load the IFrame Player API
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.onerror = function() {
      console.error('Failed to load YouTube IFrame API');
      ToastManager.show('Failed to load YouTube player');
    };
    const firstScript = document.getElementsByTagName('script')[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(tag, firstScript);
    } else {
      document.head.appendChild(tag);
    }

    // Set callback
    window.onYouTubeIframeAPIReady = function() {
      createYTPlayer();
    };
  }

  function createYTPlayer() {
    try {
      ytPlayer = new YT.Player('yt-player-container', {
        height: '1',
        width: '1',
        videoId: playlist[currentIndex].ytId,
        playerVars: {
          'autoplay': 0,
          'controls': 0,
          'disablekb': 1,
          'fs': 0,
          'iv_load_policy': 3,
          'modestbranding': 1,
          'rel': 0,
          'showinfo': 0,
          'playsinline': 1,
        },
        events: {
          'onReady': onPlayerReady,
          'onStateChange': onPlayerStateChange,
          'onError': onPlayerError,
        }
      });
    } catch (e) {
      console.error('Failed to create YouTube player:', e);
    }
  }

  function onPlayerReady(event) {
    ytReady = true;
    const savedVol = localStorage.getItem('bp-volume');
    if (savedVol !== null) {
      lastVolume = parseInt(savedVol);
      ytPlayer.setVolume(lastVolume);
    }
    updateVolumeUI();
    updatePlayButton();
  }

  function onPlayerStateChange(event) {
    switch (event.data) {
      case YT.PlayerState.PLAYING:
        isPlaying = true;
        updatePlayButton();
        updateFABState();
        updatePlaylistActive();
        startProgressTracking();
        break;
      case YT.PlayerState.PAUSED:
        isPlaying = false;
        updatePlayButton();
        updateFABState();
        updatePlaylistActive();
        stopProgressTracking();
        break;
      case YT.PlayerState.ENDED:
        stopProgressTracking();
        handleTrackEnd();
        break;
    }
  }

  function onPlayerError(event) {
    console.warn('YouTube player error:', event.data);
    // Error codes: 2=invalid param, 3=video not found, 5=HTML5 error, 100=removed, 101/150=private
    if (event.data === 2 || event.data === 5) {
      ToastManager.show('Song unavailable, skipping...');
    }
    setTimeout(() => {
      nextTrack();
    }, 800);
  }

  /* ============================================
     PROGRESS TRACKING
     ============================================ */
  function startProgressTracking() {
    stopProgressTracking();
    progressInterval = setInterval(updateProgress, 500);
  }

  function stopProgressTracking() {
    if (progressInterval) {
      clearInterval(progressInterval);
      progressInterval = null;
    }
  }

  function updateProgress() {
    if (!ytPlayer || typeof ytPlayer.getDuration !== 'function') return;
    try {
      const current = ytPlayer.getCurrentTime() || 0;
      const duration = ytPlayer.getDuration() || 0;
      if (duration > 0) {
        const pct = (current / duration) * 100;
        if (els.progressFill) els.progressFill.style.width = pct + '%';
        if (els.currentTime) els.currentTime.textContent = Utils.formatTime(current);
        if (els.totalTime) els.totalTime.textContent = Utils.formatTime(duration);
      }
    } catch (e) {}
  }

  /* ============================================
     DOM CREATION
     ============================================ */
  function createDOM() {
    if (document.querySelector('.music-player-fab')) return;

    // Hidden YouTube player container
    const ytContainer = document.createElement('div');
    ytContainer.id = 'yt-player-container';
    ytContainer.style.cssText = 'position:fixed;bottom:0;left:0;width:1px;height:1px;opacity:0.01;pointer-events:none;z-index:-1;';
    document.body.appendChild(ytContainer);

    // FAB button
    const fab = document.createElement('button');
    fab.className = 'music-player-fab';
    fab.setAttribute('aria-label', 'Open music player');
    fab.innerHTML = ICONS.music;
    fab.addEventListener('click', (e) => { e.stopPropagation(); togglePanel(); });
    document.body.appendChild(fab);

    // Panel
    const panel = document.createElement('div');
    panel.className = 'music-player-panel';
    panel.innerHTML = buildPanelHTML();
    document.body.appendChild(panel);

    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
      if (isPanelOpen && !e.target.closest('.music-player-panel') && !e.target.closest('.music-player-fab')) {
        closePanel();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isPanelOpen) closePanel();
    });
  }

  function buildPanelHTML() {
    const track = playlist[currentIndex];
    return `
      <div class="player-section player-now-playing">
        <div class="player-cover-wrap">
          <img class="player-cover-img" src="${track.cover}" alt="${track.title}" 
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"/>
          <div class="player-cover-placeholder" style="display:none; background:linear-gradient(135deg, ${track.color}44, ${track.color}22);">
            ${ICONS.music}
          </div>
        </div>
        <div class="player-track-info">
          <div class="player-track-title">${track.title}</div>
          <div class="player-track-artist">${track.artist}</div>
        </div>
      </div>
      <div class="player-controls-main">
        <button class="player-ctrl-btn player-shuffle-btn" aria-label="Shuffle" title="Shuffle">${ICONS.shuffle}</button>
        <button class="player-ctrl-btn player-prev-btn" aria-label="Previous">${ICONS.prev}</button>
        <button class="player-ctrl-btn player-play-btn" aria-label="Play/Pause">${ICONS.play}</button>
        <button class="player-ctrl-btn player-next-btn" aria-label="Next">${ICONS.next}</button>
        <button class="player-ctrl-btn player-repeat-btn" aria-label="Repeat" title="Repeat">${ICONS.repeatOff}</button>
      </div>
      <div class="player-progress-wrap">
        <span class="player-time player-current-time">0:00</span>
        <div class="player-progress-bar">
          <div class="player-progress-fill"></div>
        </div>
        <span class="player-time player-total-time">0:00</span>
      </div>
      <div class="player-volume-wrap">
        <button class="player-ctrl-btn player-mute-btn" aria-label="Mute">${ICONS.volume}</button>
        <input type="range" class="player-volume-slider" min="0" max="100" step="1" value="50" aria-label="Volume">
      </div>
      <button class="player-playlist-toggle" aria-label="Show playlist">
        ${ICONS.list} <span>Playlist</span>
      </button>
      <div class="player-playlist" style="display:none;">
        <div class="player-playlist-header">
          <span>BLACKPINK PLAYLIST</span>
          <span class="player-playlist-count">${playlist.length} songs</span>
        </div>
        <div class="player-playlist-list">
          ${playlist.map((t, i) => `
            <div class="player-playlist-item ${i === currentIndex ? 'active' : ''}" data-index="${i}">
              <span class="playlist-item-num">${i === currentIndex && isPlaying ? ICONS.pause : String(i + 1).padStart(2, '0')}</span>
              <div class="playlist-item-info">
                <div class="playlist-item-title">${t.title}</div>
                <div class="playlist-item-artist">${t.artist}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ============================================
     CACHE ELEMENTS
     ============================================ */
  function cacheElements() {
    const p = document.querySelector('.music-player-panel');
    if (!p) return;
    els = {
      fab:            document.querySelector('.music-player-fab'),
      panel:          p,
      playBtn:        p.querySelector('.player-play-btn'),
      prevBtn:        p.querySelector('.player-prev-btn'),
      nextBtn:        p.querySelector('.player-next-btn'),
      shuffleBtn:     p.querySelector('.player-shuffle-btn'),
      repeatBtn:      p.querySelector('.player-repeat-btn'),
      muteBtn:        p.querySelector('.player-mute-btn'),
      title:          p.querySelector('.player-track-title'),
      artist:         p.querySelector('.player-track-artist'),
      cover:          p.querySelector('.player-cover-img'),
      coverPlaceholder: p.querySelector('.player-cover-placeholder'),
      progressFill:   p.querySelector('.player-progress-fill'),
      progressBar:    p.querySelector('.player-progress-bar'),
      currentTime:    p.querySelector('.player-current-time'),
      totalTime:      p.querySelector('.player-total-time'),
      volumeSlider:   p.querySelector('.player-volume-slider'),
      playlistToggle: p.querySelector('.player-playlist-toggle'),
      playlist:       p.querySelector('.player-playlist'),
      playlistList:   p.querySelector('.player-playlist-list'),
    };
  }

  /* ============================================
     EVENT LISTENERS
     ============================================ */
  function setupEventListeners() {
    els.playBtn?.addEventListener('click', togglePlay);
    els.prevBtn?.addEventListener('click', prevTrack);
    els.nextBtn?.addEventListener('click', nextTrack);
    els.shuffleBtn?.addEventListener('click', toggleShuffle);
    els.repeatBtn?.addEventListener('click', cycleRepeat);
    els.muteBtn?.addEventListener('click', toggleMute);
    els.volumeSlider?.addEventListener('input', changeVolume);
    els.progressBar?.addEventListener('click', seekTo);
    els.playlistToggle?.addEventListener('click', togglePlaylist);
    els.playlistList?.addEventListener('click', handlePlaylistClick);
  }

  /* ============================================
     PANEL OPEN / CLOSE
     ============================================ */
  function togglePanel() { isPanelOpen ? closePanel() : openPanel(); }

  function openPanel() {
    isPanelOpen = true;
    els.panel.classList.add('active');
    els.fab.setAttribute('aria-label', 'Close music player');
  }

  function closePanel() {
    isPanelOpen = false;
    els.panel?.classList.remove('active');
    els.fab?.setAttribute('aria-label', 'Open music player');
  }

  /* ============================================
     PLAYBACK (YouTube)
     ============================================ */
  function togglePlay() {
    if (!ytReady || !ytPlayer) {
      ToastManager.show('Player loading...');
      return;
    }
    if (isPlaying) {
      ytPlayer.pauseVideo();
    } else {
      ytPlayer.playVideo();
    }
  }

  function loadTrack(index) {
    if (index !== undefined) currentIndex = index;
    const track = playlist[currentIndex];
    if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
      ytPlayer.loadVideoById(track.ytId);
    }
    updateTrackInfo();
    updatePlaylistActive();
  }

  function playTrack(index) {
    currentIndex = index;
    loadTrack();
  }

  function nextTrack() {
    if (shuffleOn) {
      pickShuffleNext();
    } else {
      currentIndex = (currentIndex + 1) % playlist.length;
    }
    loadTrack();
  }

  function prevTrack() {
    if (shuffleOn && shuffleHistory.length > 1) {
      shuffleHistory.pop();
      currentIndex = shuffleHistory[shuffleHistory.length - 1];
    } else {
      currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    }
    loadTrack();
  }

  function pickShuffleNext() {
    if (playlist.length <= 1) return;
    let next;
    do {
      next = Math.floor(Math.random() * playlist.length);
    } while (next === currentIndex && playlist.length > 1);
    currentIndex = next;
    shuffleHistory.push(currentIndex);
    if (shuffleHistory.length > playlist.length) shuffleHistory.shift();
  }

  /* ============================================
     AUTO NEXT
     ============================================ */
  function handleTrackEnd() {
    if (repeatMode === 'one') {
      if (ytPlayer && typeof ytPlayer.seekTo === 'function') {
        ytPlayer.seekTo(0, true);
        ytPlayer.playVideo();
      }
      return;
    }

    if (repeatMode === 'all' || currentIndex < playlist.length - 1 || shuffleOn) {
      nextTrack();
    } else {
      isPlaying = false;
      updatePlayButton();
      updateFABState();
      updatePlaylistActive();
    }
  }

  /* ============================================
     UI UPDATES
     ============================================ */
  function updateTrackInfo() {
    const track = playlist[currentIndex];
    if (els.title) els.title.textContent = track.title;
    if (els.artist) els.artist.textContent = track.artist;
    if (els.cover) {
      els.cover.src = track.cover;
      els.cover.style.display = '';
      els.cover.setAttribute('alt', track.title);
    }
    if (els.coverPlaceholder) {
      els.coverPlaceholder.style.display = 'none';
      els.coverPlaceholder.style.background = `linear-gradient(135deg, ${track.color}44, ${track.color}22)`;
    }
    if (els.progressFill) els.progressFill.style.width = '0%';
    if (els.currentTime) els.currentTime.textContent = '0:00';
    if (els.totalTime) els.totalTime.textContent = '0:00';
  }

  function updatePlayButton() {
    if (els.playBtn) {
      els.playBtn.innerHTML = isPlaying ? ICONS.pause : ICONS.play;
      els.playBtn.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
    }
  }

  function updateFABState() {
    els.fab?.classList.toggle('playing', isPlaying);
  }

  function seekTo(e) {
    if (!ytReady || !ytPlayer || typeof ytPlayer.getDuration !== 'function') return;
    try {
      const rect = els.progressBar.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const duration = ytPlayer.getDuration();
      if (duration > 0) ytPlayer.seekTo(pct * duration, true);
    } catch (e) {}
  }

  /* ============================================
     VOLUME
     ============================================ */
  function changeVolume(e) {
    const vol = parseInt(e.target.value);
    if (ytReady && ytPlayer && typeof ytPlayer.setVolume === 'function') {
      ytPlayer.setVolume(vol);
      if (vol === 0 && !ytPlayer.isMuted()) {
        ytPlayer.mute();
      } else if (vol > 0 && ytPlayer.isMuted()) {
        ytPlayer.unMute();
      }
    }
    lastVolume = vol;
    localStorage.setItem('bp-volume', vol);
    updateMuteIcon();
  }

  function toggleMute() {
    if (!ytReady || !ytPlayer) return;
    if (ytPlayer.isMuted() || ytPlayer.getVolume() === 0) {
      ytPlayer.unMute();
      ytPlayer.setVolume(lastVolume > 0 ? lastVolume : 50);
    } else {
      lastVolume = ytPlayer.getVolume();
      ytPlayer.mute();
    }
    updateVolumeUI();
    updateMuteIcon();
  }

  function updateVolumeUI() {
    if (!ytReady || !ytPlayer) return;
    try {
      const vol = ytPlayer.isMuted() ? 0 : ytPlayer.getVolume();
      if (els.volumeSlider) els.volumeSlider.value = vol;
    } catch (e) {}
  }

  function updateMuteIcon() {
    if (els.muteBtn) {
      const vol = (ytReady && ytPlayer) ? (ytPlayer.isMuted() ? 0 : ytPlayer.getVolume()) : 50;
      els.muteBtn.innerHTML = vol === 0 ? ICONS.mute : ICONS.volume;
    }
  }

  function loadSavedState() {
    const savedVol = localStorage.getItem('bp-volume');
    if (savedVol !== null) {
      lastVolume = parseInt(savedVol);
      if (els.volumeSlider) els.volumeSlider.value = lastVolume;
    }
    updateMuteIcon();
  }

  /* ============================================
     SHUFFLE / REPEAT
     ============================================ */
  function toggleShuffle() {
    shuffleOn = !shuffleOn;
    if (shuffleOn) {
      shuffleHistory = [currentIndex];
      els.shuffleBtn?.classList.add('active');
      ToastManager.show('Shuffle ON');
    } else {
      shuffleHistory = [];
      els.shuffleBtn?.classList.remove('active');
      ToastManager.show('Shuffle OFF');
    }
  }

  function cycleRepeat() {
    const modes = ['off', 'all', 'one'];
    const idx = (modes.indexOf(repeatMode) + 1) % modes.length;
    repeatMode = modes[idx];

    if (els.repeatBtn) {
      els.repeatBtn.classList.toggle('active', repeatMode !== 'off');
      if (repeatMode === 'one') {
        els.repeatBtn.innerHTML = ICONS.repeatOne;
        els.repeatBtn.classList.add('repeat-one');
      } else {
        els.repeatBtn.innerHTML = repeatMode === 'all' ? ICONS.repeatAll : ICONS.repeatOff;
        els.repeatBtn.classList.remove('repeat-one');
      }
    }
    const labels = { off: 'Repeat OFF', all: 'Repeat ALL', one: 'Repeat ONE' };
    ToastManager.show(labels[repeatMode]);
  }

  /* ============================================
     PLAYLIST UI
     ============================================ */
  function togglePlaylist() {
    if (!els.playlist) return;
    const isOpen = els.playlist.style.display !== 'none';
    els.playlist.style.display = isOpen ? 'none' : 'block';
    els.playlistToggle?.classList.toggle('active', !isOpen);
  }

  function handlePlaylistClick(e) {
    const item = e.target.closest('.player-playlist-item');
    if (!item) return;
    const index = parseInt(item.dataset.index);
    if (isNaN(index)) return;
    playTrack(index);
  }

  function updatePlaylistActive() {
    if (!els.playlistList) return;
    els.playlistList.querySelectorAll('.player-playlist-item').forEach((item, i) => {
      item.classList.toggle('active', i === currentIndex);
      const num = item.querySelector('.playlist-item-num');
      if (num) {
        num.innerHTML = (i === currentIndex && isPlaying) ? ICONS.pause : String(i + 1).padStart(2, '0');
      }
    });
  }

  /* ============================================
     PUBLIC API
     ============================================ */
  function getPlaylist() { return playlist; }
  function getCurrentTrack() { return playlist[currentIndex]; }

  return { init, togglePlay, nextTrack, prevTrack, getPlaylist, getCurrentTrack };
})();

document.addEventListener('DOMContentLoaded', () => {
  MusicPlayer.init();
});
