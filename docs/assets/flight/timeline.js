// Replay seconds, not mission elapsed time. The order follows NASA's
// Artemis II ascent and mission timeline: https://www.nasa.gov/artemis-ii-press-kit/
export const duration = 15;
export const phases = [
  [0, 'Engine ignition', 'Four RS-25 engines start beneath the orange core at Kennedy Space Center’s Pad 39B.'],
  [.84, 'Liftoff', 'The twin solid boosters ignite. The supply arms swing clear as the rocket lifts off.'],
  [2.30, 'Max Q', 'The rocket passes through the point of greatest aerodynamic pressure.'],
  [3.24, 'Booster separation', 'The two spent boosters peel away. The core engines keep pushing Orion toward space.'],
  [4.46, 'Fairing release', 'Three panels uncover Orion’s service module. The launch abort tower pulls clear.'],
  [5.60, 'Core separation', 'The main engines shut down. The orange core falls behind as the next stage extends its nozzle.'],
  [6.80, 'Solar deployment', 'Four hinged solar wings open to power Orion. Together they span about 63 feet.'],
  [7.76, 'Upper stage', 'The RL10 engine fires twice. The first burn raises the orbit’s low point and the second raises its high point.'],
  [8.80, 'Orion separation', 'Orion flies free of the upper stage. The crew can now practice maneuvering around it.'],
  [10.05, 'Translunar injection', 'On flight day two, Orion fires its own engine to leave Earth orbit on a path around the Moon.'],
  [11.55, 'Lunar flyby', 'Orion swings around the far side of the Moon. The Moon blocks radio contact with Earth during the pass.'],
  [13.57, 'Homeward bound', 'The combined gravity of Earth and the Moon brings Orion back toward Earth on a free-return trajectory.'],
];

export const clamp = n => Math.min(1, Math.max(0, n));
export function ramp(t, from, to) {
  const x = clamp((t - from) / (to - from));
  return x * x * (3 - 2 * x);
}
const mix = (a, b, t) => a + (b - a) * t;

// A compressed camera move from the atmospheric limb out to cislunar
// space. Planet sizes, distances and the flyby path are illustrative.
function worlds(t, w, h, lunarX) {
  const side = Math.min(w, h);
  const orbit = ramp(t, 3, 8.9);
  const depart = ramp(t, 9.05, 12);
  const back = ramp(t, 13.35, duration);
  const radius = side * (mix(1.18, .196, orbit) - .093 * depart + .077 * back);
  const earth = {
    x: w * (.12 + .105 * orbit - .071 * depart + .057 * back),
    y: mix(h * .81, h * .73 - .194 * side, orbit) + radius,
    radius, opacity: ramp(t, 2.25, 3.9), rotation: -.94 - .085 * t,
  };
  const arrival = ramp(t, 8.9, 12.3);
  const moon = {
    x: mix(w * .85, lunarX, arrival) + w * .105 * back,
    y: h * (.31 + .17 * arrival - .16 * back),
    radius: side * (.055 + .118 * arrival - .092 * back),
    opacity: ramp(t, 6.1, 7.84), rotation: -.20 + .48 * arrival + .1 * back,
  };
  return { earth, moon };
}

// Follow a smooth curve around the lunar limb and turn the nose along it.
function flyby(seconds, w, h, mx) {
  const s = Math.min(w, h);
  const my = h * .48;
  const p = [
    [9.5, w * .41, h * .45], [10.4, w * .495, my + .11 * s],
    [11.45, mx - .13 * s, my + .202 * s],
    [12.05, mx + .078 * s, my + .224 * s],
    [12.60, mx + .215 * s, my + .045 * s],
    [13.05, mx + .16 * s, my - .166 * s],
    [13.57, mx - .063 * s, my - .23 * s],
    [14.23, w * .456, h * .445], [15, w * .276, h * .612],
  ];
  const i = Math.min(p.length - 2, Math.max(0, p.findLastIndex(([t]) => t < seconds)));
  const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
  const u = clamp((seconds - b[0]) / (c[0] - b[0]));
  function axis(j, at) {
    const tangentA = (c[j] - a[j]) / 2, tangentB = (d[j] - b[j]) / 2;
    return mix(b[j], c[j], ramp(at, 0, 1)) +
      at * (1 - at) * ((1 - at) * tangentA - at * tangentB);
  }
  const slope = j => axis(j, u + .001) - axis(j, u - .001);
  return { x: axis(1, u), y: axis(2, u), angle: Math.atan2(slope(1), -slope(2)) };
}

// Sample everything from the playhead, including the camera. No simulation
// state accumulates, so a swipe can reverse even a half-finished separation.
export function sample(elapsed, width, height, dpr, reduced = false) {
  // The ascent choreography uses a half-speed clock, leaving the remainder
  // of the 15-second replay for departure, the lunar swingby and return.
  const time = elapsed * .5;
  const ease = (a, b) => ramp(time, a, b);
  const pulse = (a, b, c, d) => ease(a, b) * (1 - ease(c, d));
  const span = Math.min(height * .565, width * .82, 760);
  const startX = Math.max(width * .155, span * .40);
  const startY = height - span * .565;
  const portrait = clamp((1.4 - width / height) / .9);
  const lunarX = Math.min(.73 * width, width - .335 * Math.min(width, height));
  const rise = ease(.42, 2.52);
  const travel = ease(.68, 4.85);
  const zoom = ease(3.01, 3.83);
  const center = 49 + 27 * ease(2.69, 3.68) + 5.8 * ease(4.04, 4.86);
  let scale = span / 98 * (1 + .20 * ease(.81, 2.12) + 2 * zoom + .44 * ease(4.16, 4.64));
  let angle = (1.26 - .64 * portrait) * ease(.7, 2.68);
  const tilt = -.08 - .12 * ease(.58, 1.75) + .86 * ease(2.66, 3.97) - .25 * ease(5.1, 6.4) + .31 * ease(6.5, 7.4);
  const distance = (81.8 - center) * scale * Math.cos(tilt);
  const shift = ease(1.6, 2.66) * (span * .40 * (1 - ease(2.65, 4.85)) - distance);
  let x = mix(startX, width * (.74 - .11 * portrait), travel) + Math.sin(angle) * shift;
  let y = mix(startY, height * .47, rise) - height * .115 * ease(2, 4.75) - Math.cos(angle) * shift;
  if (elapsed > 8.7) {
    const path = flyby(elapsed, width, height, lunarX);
    const pan = ramp(elapsed, 8.7, 10.10);
    x = mix(x, path.x, pan);
    y = mix(y, path.y, pan);
    angle = mix(angle, path.angle, ramp(elapsed, 8.7, 10.36));
    const size = Math.min(width, height) * (.009 + .003 * ease(6.8, 7.4));
    scale = mix(scale, size, ramp(elapsed, 9.75, 11.88));
  }
  return {
    width, height, dpr, time, elapsed, reduced, span, startX, startY,
    ...worlds(elapsed, width, height, lunarX),
    x: reduced ? width / 2 : x,
    y: reduced ? height * .56 : y,
    angle: reduced ? 0 : angle, tilt,
    center, scale, opacity: 1 - ramp(elapsed, 14.46, 15),
    fire: pulse(.045, .33, 2.76, 2.86),
    solids: pulse(.40, .49, 1.52, 1.65),
    split: ease(1.62, 2.59), panels: ease(2.23, 2.94),
    tower: ease(2.38, 3.02), core: ease(2.90, 3.68),
    nozzle: ease(3.15, 3.47), wings: ease(3.40, 3.99),
    burn: pulse(3.88, 3.94, 4.01, 4.065) + pulse(4.10, 4.15, 4.30, 4.36),
    upper: ease(4.4, 4.98), injection: pulse(5.025, 5.14, 5.37, 5.46),
  };
}

// Keep the active vehicle below the controls while inspecting a stage.
export function frameForInspection(frame, stripBottom) {
  const { width, height, span, time } = frame;
  const available = height - stripBottom;
  const size = Math.min(span, Math.max(80, available * .71));
  const late = ramp(time, 2.9, 3.72);
  const safeY = stripBottom + size * (.63 - .24 * late);
  frame.opacity = 1;
  if (time > 5) {
    // Move the whole flyby as one so the Moon stays inside the path.
    const dy = Math.max(0, stripBottom - (height * .48 - .32 * Math.min(width, height)));
    const factor = ramp(time, 5, 5.7);
    frame.moon.y += dy * factor;
    frame.y = mix(Math.max(frame.y, safeY), frame.y + dy, factor);
    return frame;
  }
  frame.scale *= size / span;
  frame.x = Math.max(size * .44, Math.min(frame.x, width - size * .44));
  frame.y = Math.min(height - size * .50, Math.max(frame.y, safeY));
  frame.startX = Math.max(size * .44, frame.startX);
  frame.startY = Math.min(height - size * .50, Math.max(frame.startY, safeY));
  return frame;
}
