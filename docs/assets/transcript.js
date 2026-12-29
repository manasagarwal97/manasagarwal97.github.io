for (const section of document.querySelectorAll('.article-video')) {
  const video = section.querySelector('video');
  for (const cue of section.querySelectorAll('[data-seconds]')) {
    cue.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || video.error) return;
      event.preventDefault();
      video.currentTime = Number(cue.dataset.seconds);
      video.focus({ preventScroll: true });
      video.scrollIntoView({ block: 'center' });
      video.play().catch(() => {
        // The native player remains available if playback needs another tap.
      });
    });
  }
}
