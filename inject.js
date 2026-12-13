(function () {
  "use strict";

  // ===== CONFIG =====
  const THEME = {
    bg: "#121212",
    surface: "#181818",
    accent: "#1db954",
    text: "#ffffff",
    textMuted: "#a7a7a7",
    radius: "8px",
    font: "'CircularSp', sans-serif"
  };

  // ===== INJECT STYLES =====
  function injectStyles() {
    const style = document.createElement("style");
    style.id = "spotify-tizen-theme";
    style.textContent = `
      :root {
        --bg: ${THEME.bg} !important;
        --surface: ${THEME.surface} !important;
        --accent: ${THEME.accent} !important;
        --text: ${THEME.text} !important;
        --text-muted: ${THEME.textMuted} !important;
        --radius: ${THEME.radius} !important;
      }
      body {
        background: ${THEME.bg} !important;
        font-family: ${THEME.font} !important;
      }
      /* Remove header clutter for TV */
      header { opacity: 0.9; }
      /* Larger text for TV distance */
      .view-playlist-track,
      .view-playlist-header__item,
      .view-playlist-playbar__title {
        font-size: 1.2rem !important;
      }
      /* Hide non-essential UI */
      .view-playlist-playbar__right,
      .view-queue,
      .view-playlist-playbar__left .view-playlist-playbar__button:not(.play) {
        display: none !important;
      }
      /* Focus ring for remote navigation */
      .focused,
      [data-focus="true"],
      .focus {
        outline: 3px solid ${THEME.accent} !important;
        outline-offset: 2px !important;
      }
    `;
    document.head.appendChild(style);
  }

  // ===== REMOTE KEY HANDLING =====
  function handleKeys() {
    document.addEventListener("keydown", (e) => {
      // OK = play/pause
      if (e.key === "Enter" || e.key === " " || e.code === "NumpadEnter") {
        e.preventDefault();
        const playBtn = document.querySelector(
          'button[data-testid="play-pause-button"], button[aria-label="Play"], button[aria-label="Pause"]'
        );
        if (playBtn) playBtn.click();
      }
      // Next
      if (e.key === "ArrowRight" || e.code === "MediaTrackNext") {
        const nextBtn = document.querySelector(
          'button[data-testid="skip-next-button"], button[aria-label="Next"]'
        );
        if (nextBtn) nextBtn.click();
      }
      // Previous
      if (e.key === "ArrowLeft" || e.code === "MediaTrackPrevious") {
        const prevBtn = document.querySelector(
          'button[data-testid="skip-previous-button"], button[aria-label="Previous"]'
        );
        if (prevBtn) prevBtn.click();
      }
      // Volume up/down
      if (e.code === "AudioVolumeUp") {
        e.preventDefault();
        const vol = document.querySelector('input[type="range"][aria-label="Volume"]');
        if (vol) { vol.value = Math.min(100, parseInt(vol.value) + 10); vol.dispatchEvent(new Event("input", {bubbles:true})); }
      }
      if (e.code === "AudioVolumeDown") {
        e.preventDefault();
        const vol = document.querySelector('input[type="range"][aria-label="Volume"]');
        if (vol) { vol.value = Math.max(0, parseInt(vol.value) - 10); vol.dispatchEvent(new Event("input", {bubbles:true})); }
      }
    });
  }

  // ===== INIT =====
  function init() {
    injectStyles();
    handleKeys();
    console.log("[spotify-tizen] theme injected");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();   
