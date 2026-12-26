import { duration, phases, sample, frameForInspection } from './flight/timeline.js';

const trigger = document.getElementById('artemis-launch-trigger');
const dialog = document.getElementById('artemis-launch');
const toggle = dialog.querySelector('.launch-toggle');
const phase = dialog.querySelector('.launch-phase');
const strip = dialog.querySelector('.launch-strip');
const details = dialog.querySelector('.launch-details');
const scrubber = details.querySelector('input');
const help = dialog.querySelector('#launch-help');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(pointer: coarse)');
let canvas = dialog.querySelector('canvas');
let renderer, request, release, previous, drag;
let held = false, time = 0, orbit = 0, moved = false;
let session = 0, loadingTimeout;
scrubber.max = duration * 1000;

// Fetch the renderer only on intent. Preparing it does not open the overlay.
const loadScene = () => import('./flight/scene.js');
for (const event of ['pointerenter', 'focus']) {
  trigger.addEventListener(event, () => loadScene().catch(() => {}), { once: true });
}

function setHeld(value) {
  held = value;
  previous = undefined;
  dialog.toggleAttribute('data-held', held);
  details.hidden = !held;
  toggle.title = held ? 'Resume launch' : 'Pause launch';
  toggle.setAttribute('aria-label', toggle.title);
  help.textContent = held
    ? (renderer?.orbit ? 'Drag to rotate. ' : '') + (touch.matches ? 'Swipe up to resume.' : 'Scroll down to resume.')
    : 'Scroll up or swipe down to rewind. Press Space to pause.';
}

function paint() {
  const [start, name, explanation] = phases.findLast(([t]) => t <= time);
  if (phase.textContent !== name) {
    phase.textContent = name;
    details.querySelector('p').textContent = explanation;
    scrubber.setAttribute('aria-valuetext', name);
  }
  scrubber.value = Math.round(time * 1000);
  dialog.style.setProperty('--progress', time / duration);
  if (!renderer) return;
  const w = dialog.clientWidth, h = dialog.clientHeight;
  if (!w || !h) return;
  const dpr = Math.min(devicePixelRatio, 2, Math.sqrt(2500000 / (w * h)));
  // With reduced motion, show one still per stage instead of flying across the page.
  const reduced = reducedMotion.matches;
  const pose = reduced && !held ? start + .60 : time;
  const frame = sample(pose, w, h, dpr, reduced);
  if (held) frameForInspection(frame, strip.getBoundingClientRect().bottom + 10);
  frame.orbit = orbit;
  renderer.draw(frame);
}

function tick(now) {
  request = 0;
  if (!dialog.open) return;
  if (!held && renderer && previous !== undefined) time += (now - previous) / 1000;
  if (time >= duration) {
    dialog.close();
    return;
  }
  if (held || !reducedMotion.matches || previous === undefined ||
      phases.findLast((p) => p[0] <= time)[1] !== phase.textContent) paint();
  previous = now;
  if (!held && renderer) schedule();
}

function schedule() {
  if (!request && dialog.open) request = requestAnimationFrame(tick);
}

function rewind(seconds) {
  setHeld(true);
  time = Math.max(0, Math.min(time - seconds, duration - .01));
  schedule();
}

function resume() {
  if (held) {
    setHeld(false);
    schedule();
  }
}

function switchPlayback() {
  if (held) resume();
  else rewind(0);
}

async function prepare(id) {
  try {
    const { createScene } = await loadScene();
    if (dialog.open && session === id) {
      renderer = createScene(canvas, () => { if (dialog.open && held) paint(); });
    }
  } catch (error) {
    console.warn('Could not start the 3D launch.', error);
  }
  if (!dialog.open || session !== id) return;
  if (!renderer) {
    // A canvas with a failed WebGL context may not accept a 2D context.
    const { createFallback } = await import('./flight/fallback.js');
    if (!dialog.open || session !== id) return;
    const replacement = canvas.cloneNode(false);
    canvas.replaceWith(replacement);
    canvas = replacement;
    renderer = createFallback(canvas);
  }
  dialog.toggleAttribute('data-orbit', !!renderer.orbit);
  setHeld(held);
}

trigger.addEventListener('click', async () => {
  if (dialog.open) return;
  const id = ++session;
  clearTimeout(release);
  time = orbit = 0;
  moved = false;
  dialog.querySelector('.launch-rewind').textContent = touch.matches ? 'Swipe down to rewind' : 'Scroll up to rewind';
  setHeld(false);
  phase.textContent = 'Preparing launch';
  dialog.style.setProperty('--progress', 0);
  dialog.showModal();
  try {
    if (!renderer) {
      loadingTimeout = setTimeout(() => { if (id === session) dialog.close(); }, 6500);
      await prepare(id);
    }
    if (!dialog.open || session !== id) return;
    clearTimeout(loadingTimeout);
    paint();
    schedule();
  } catch (error) {
    console.error('Launch unavailable.', error);
    if (session === id) dialog.close();
  }
});

dialog.addEventListener('close', () => {
  if (dialog.open) return;
  session++;
  clearTimeout(loadingTimeout);
  cancelAnimationFrame(request);
  request = 0;
  drag = null;
  if (document.hasFocus()) trigger.focus({ preventScroll: true });
  // Keep quick replays instant, but free GPU buffers once the visitor moves on.
  release = setTimeout(() => {
    renderer?.dispose?.();
    renderer = null;
  }, 20000);
});

function dismiss() {
  if (dialog.open) dialog.close();
}
window.addEventListener('blur', dismiss);
window.addEventListener('pagehide', dismiss);
document.addEventListener('visibilitychange', () => { if (document.hidden) dismiss(); });
dialog.addEventListener('click', event => {
  if (!moved && (event.target === canvas || event.target === dialog)) dismiss();
});

toggle.addEventListener('click', switchPlayback);
scrubber.addEventListener('input', () => {
  time = Math.min(duration - .01, scrubber.valueAsNumber / 1000);
  schedule();
});
dialog.addEventListener('keydown', event => {
  if (['PageUp', 'PageDown', 'Home', 'End'].includes(event.key) && event.target !== scrubber) {
    event.preventDefault();
    if (event.key === 'PageUp') rewind(.5);
    if (event.key === 'PageDown') resume();
    if (event.key === 'Home') rewind(time);
    if (event.key === 'End') rewind(time - (duration - .5));
    return;
  }
  if (event.target === scrubber && event.key !== ' ') return;
  if (event.key === ' ' && event.target !== toggle && !event.target.closest('form')) switchPlayback();
  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') rewind(.18);
  else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') resume();
  else return;
  event.preventDefault();
});
dialog.addEventListener('wheel', event => {
  if (event.ctrlKey || !event.deltaY) return;
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
  if (event.deltaY < 0) rewind(Math.min(1.2, -event.deltaY * unit / 140));
  else resume();
}, { passive: false });

dialog.addEventListener('pointerdown', event => {
  if (event.target !== canvas || !event.isPrimary) return;
  moved = false;
  canvas.setPointerCapture(event.pointerId);
  drag = { x: event.clientX, y: event.clientY, mode: '' };
});
dialog.addEventListener('pointermove', event => {
  if (!drag || !event.isPrimary) return;
  const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
  if (!drag.mode) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
    moved = true;
    drag.mode = Math.abs(dy) > Math.abs(dx) ? 'time' : 'orbit';
  }
  if (drag.mode === 'time') {
    if (dy > 0) rewind(dy * duration / dialog.clientHeight);
    if (dy < 0) resume();
  } else if (renderer?.orbit) {
    orbit += dx * 5 / dialog.clientWidth;
    rewind(0);
  }
  drag.x = event.clientX;
  drag.y = event.clientY;
});
dialog.addEventListener('lostpointercapture', () => { drag = null; });
window.addEventListener('resize', () => { if (dialog.open && renderer) paint(); });
