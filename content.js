// YouTube Speed Control Extension
// Injects a speed control overlay into YouTube video players

(function() {
  'use strict';

  const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  let speedOverlay = null;
  let currentVideo = null;
  let observer = null;

  // Find the video element within the YouTube player
  function findVideoElement() {
    const player = document.querySelector('#movie_player');
    if (!player) return null;
    
    const video = player.querySelector('video');
    return video;
  }

  // Create the speed control overlay
  function createSpeedOverlay() {
    if (speedOverlay) return speedOverlay;

    const overlay = document.createElement('div');
    overlay.id = 'yt-speed-control-overlay';
    overlay.className = 'yt-speed-overlay';

    const container = document.createElement('div');
    container.className = 'yt-speed-container';

    SPEEDS.forEach(speed => {
      const button = document.createElement('button');
      button.className = 'yt-speed-button';
      button.textContent = speed + 'x';
      button.dataset.speed = speed;
      
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        setPlaybackSpeed(speed);
        updateActiveButton(speed);
      });

      container.appendChild(button);
    });

    overlay.appendChild(container);
    return overlay;
  }

  // Set video playback speed
  function setPlaybackSpeed(speed) {
    if (currentVideo) {
      currentVideo.playbackRate = speed;
    }
  }

  // Update active button styling
  function updateActiveButton(speed) {
    const buttons = document.querySelectorAll('.yt-speed-button');
    buttons.forEach(btn => {
      if (parseFloat(btn.dataset.speed) === speed) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Inject overlay into video player
  function injectOverlay() {
    const player = document.querySelector('#movie_player');
    if (!player || speedOverlay) return;

    currentVideo = findVideoElement();
    if (!currentVideo) return;

    speedOverlay = createSpeedOverlay();
    player.appendChild(speedOverlay);

    // Set initial active button based on current playback rate
    const currentSpeed = currentVideo.playbackRate;
    const closestSpeed = SPEEDS.reduce((prev, curr) => 
      Math.abs(curr - currentSpeed) < Math.abs(prev - currentSpeed) ? curr : prev
    );
    updateActiveButton(closestSpeed);

    // Show overlay on video hover
    player.addEventListener('mouseenter', () => {
      if (speedOverlay) {
        speedOverlay.classList.add('visible');
      }
    });

    player.addEventListener('mouseleave', () => {
      if (speedOverlay) {
        speedOverlay.classList.remove('visible');
      }
    });
  }

  // Remove overlay
  function removeOverlay() {
    if (speedOverlay && speedOverlay.parentNode) {
      speedOverlay.parentNode.removeChild(speedOverlay);
      speedOverlay = null;
      currentVideo = null;
    }
  }

  // Watch for YouTube's SPA navigation
  function setupObserver() {
    if (observer) observer.disconnect();

    observer = new MutationObserver(() => {
      const player = document.querySelector('#movie_player');
      if (player && !speedOverlay) {
        // Wait a bit for video to load
        setTimeout(() => {
          injectOverlay();
        }, 500);
      } else if (!player && speedOverlay) {
        removeOverlay();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Initialize
  function init() {
    // Try to inject immediately
    setTimeout(() => {
      injectOverlay();
    }, 1000);

    // Setup observer for SPA navigation
    setupObserver();

    // Also listen for YouTube's navigation events
    window.addEventListener('yt-navigate-finish', () => {
      setTimeout(() => {
        removeOverlay();
        injectOverlay();
      }, 500);
    });
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

