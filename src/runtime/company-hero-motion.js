// Every banner starts as an ordinary eager image. A decoded playing video
// replaces it; loading, denial, errors and reduced motion restore the still.
export function initializeBannerMotion(videoSelector = '#ai-video') {
  const video = document.querySelector(videoSelector);
  if (!video) return;
  const media = video.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let failed = false;
  let generation = 0;
  let bufferingTimer;
  const clearBuffering = () => { clearTimeout(bufferingTimer); bufferingTimer = undefined; };
  video.muted = video.defaultMuted = true;
  video.loop = video.playsInline = true;
  const still = () => {
    clearBuffering();
    generation++;
    delete media.dataset.videoReady;
    media.dataset.playing = 'false';
  };
  const load = () => {
    if (!failed && !video.getAttribute('src')) {
      video.preload = 'auto';
      video.src = video.dataset.src;
      video.load();
    }
  };
  const play = () => {
    if (failed || reduced.matches || document.hidden || !visible) return;
    load();
    video.play().catch(still);
  };
  video.addEventListener('playing', () => {
    clearBuffering();
    const current = ++generation;
    const reveal = () => {
      if (current !== generation || failed || video.paused || reduced.matches || !visible || document.hidden) return;
      media.dataset.videoReady = 'true';
      media.dataset.playing = 'true';
    };
    if ('requestVideoFrameCallback' in video) video.requestVideoFrameCallback(reveal);
    else if (video.readyState >= 2) reveal();
  });
  video.addEventListener('pause', still);
  video.addEventListener('waiting', () => {
    // A loop boundary or short network hiccup must not flash the opening
    // poster over an already decoded frame. A sustained stall still falls
    // back to the image; initial loading never hides that image.
    clearBuffering();
    if (media.dataset.videoReady === 'true') bufferingTimer = setTimeout(still, 250);
    else still();
  });
  video.addEventListener('error', () => {
    failed = true;
    video.pause();
    still();
    video.hidden = true;
  });
  const approach = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting) && !reduced.matches) { load(); approach.disconnect(); }
  }, { rootMargin: '600px' });
  approach.observe(media);
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .05;
    if (visible && !reduced.matches && !document.hidden) play();
    else video.pause();
  }, { threshold: [0, .05] });
  observer.observe(media);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
    else play();
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) { video.pause(); still(); }
    else play();
  });
}
