import * as THREE from './three.module.min.js';
import { mergeGeometries } from './merge.js';

const PI = Math.PI, TAU = 2 * PI;
const white = 0xf9f8f2, pearl = 0xdce2e5, aluminum = 0xb8c3ca, steel = 0x677581;
const graphite = 0x263039, black = 0x111419, brass = 0xc4a265, copper = 0xc36a2b;
const radial = (r, a, y) => new THREE.Vector3(r * Math.sin(a), y, r * Math.cos(a));
const around = (count, fn) => {
  for (let i = 0; i < count; i++) fn(TAU * i / count, i);
};

// A single generated atlas keeps the graphics sharp on the close-up shots.
const stamps = {
  nasa: [0, 0, 512, 512], flag: [516, 4, 504, 252], usa: [516, 260, 504, 80],
  esa: [516, 344, 504, 164], cells: [4, 516, 504, 504], foam: [516, 516, 504, 504],
};
function markings() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const c = canvas.getContext('2d');
  let seed = 39;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  c.fillStyle = '#073780';
  c.beginPath();
  c.arc(256, 256, 212, 0, TAU);
  c.fill();
  c.fillStyle = '#fff';
  for (let i = 0; i < 110; i++) {
    const r = random() * 203, a = random() * TAU;
    c.fillRect(256 + r * Math.cos(a), 256 + r * Math.sin(a), 3, 3);
  }
  c.lineWidth = 4;
  c.strokeStyle = '#fff';
  c.beginPath();
  c.ellipse(251, 257, 191, 55, .81, 0, TAU);
  c.stroke();
  c.fillStyle = '#ef392e';
  c.beginPath();
  c.moveTo(12, 308);
  c.quadraticCurveTo(303, 212, 505, 75);
  c.quadraticCurveTo(360, 265, 92, 412);
  c.quadraticCurveTo(325, 257, 414, 157);
  c.closePath();
  c.fill();
  c.textAlign = 'center';
  c.font = 'bold 134px Georgia, serif';
  c.fillStyle = '#fff';
  c.fillText('NASA', 256, 301, 398);
  c.fillRect(...stamps.flag);
  c.fillStyle = '#bd2236';
  const stripe = stamps.flag[3] / 13;
  for (let i = 0; i < 13; i += 2) c.fillRect(516, 4 + stripe * i, 504, stripe);
  c.fillStyle = '#1f3771';
  c.fillRect(516, 4, 204, 7 * stripe);
  c.fillStyle = '#fff';
  for (let row = 0; row < 9; row++) {
    for (let i = 0; i < 6 - row % 2; i++) c.fillRect(530 + 34 * i + 17 * (row % 2), 12 + 14 * row, 7, 7);
  }
  c.font = 'bold 64px Arial, sans-serif';
  c.fillStyle = '#12161c';
  c.fillText('UNITED STATES', 768, 325, 498);
  c.fillStyle = '#0a465b';
  c.font = 'bold 213px Arial, sans-serif';
  c.fillText('esa', 768, 480);

  // Photovoltaic cell strings, silver bus bars and gold collection traces.
  c.fillStyle = '#8898b1';
  c.fillRect(...stamps.cells);
  for (let x = 0; x < 42; x++) {
    for (let y = 0; y < 28; y++) {
      c.fillStyle = ['#122a68', '#1d347f', '#242e74', '#1c4287'][Math.floor(random() * 4)];
      c.fillRect(4 + x * 12, 516 + y * 18, 11.6, 17.2);
    }
  }
  c.fillStyle = '#c3a777';
  for (let i = 1; i < 6; i++) c.fillRect(3 + i * 84, 516, 2, 504);
  for (let i = 1; i < 4; i++) c.fillRect(4, 515 + i * 126, 504, 2);
  const foam = c.createImageData(504, 504);
  for (let i = 0; i < foam.data.length; i += 4) {
    const tone = 226 + random() * 29;
    foam.data[i] = foam.data[i + 1] = foam.data[i + 2] = tone;
    foam.data[i + 3] = 255;
  }
  c.putImageData(foam, 516, 516);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function group(parent, name, x, y, z) {
  const pivot = new THREE.Group();
  pivot.name = name;
  pivot.position.set(x, y, z);
  parent.add(pivot);
  return pivot;
}

// Build in launcher coordinates (metres above nozzle level), then merge each
// moving part in its own pivot's space, including all its small fittings.
function batch(part, materials, origin = part.position) {
  const plain = [], printed = [];
  function add(g, color, stamp) {
    g.translate(-origin.x, -origin.y, -origin.z);
    const rgb = new THREE.Color(color);
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) rgb.toArray(colors, i);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    if (stamp) {
      const uv = g.attributes.uv;
      const [x, y, w, h] = stamps[stamp];
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, (x + 1 + uv.getX(i) * (w - 2)) / 1024, 1 - (y + 1 + (1 - uv.getY(i)) * (h - 2)) / 1024);
      }
      printed.push(g);
    } else plain.push(g);
  }
  function tube(y, top, r, color = white, end = r, x = 0, z = 0, n = 48) {
    add(new THREE.CylinderGeometry(end, r, top - y, n).translate(x, (top + y) / 2, z), color);
  }
  function profile(points, color, x = 0, z = 0, n = 48, start = 0, angle = TAU) {
    const meridian = points.map(([y, r]) => new THREE.Vector2(r, y));
    add(new THREE.LatheGeometry(meridian, n, start, angle).translate(x, 0, z), color);
  }
  function block(x, y, z, w, h, d, color, angle = 0) {
    add(new THREE.BoxGeometry(w, h, d).rotateY(angle).translate(x, y, z), color);
  }
  function panel(r, a, y, w, h, d, color) {
    const p = radial(r, a, y);
    block(p.x, p.y, p.z, w, h, d, color, a);
  }
  function rod(a, b, radius, color, end = radius, n = 8) {
    const v = b.clone().sub(a);
    const mid = a.clone().lerp(b, .5);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize());
    add(new THREE.CylinderGeometry(end, radius, a.distanceTo(b), n).applyQuaternion(q).translate(...mid), color);
  }
  function label(stamp, r, a, y, w, h, top = r) {
    const span = w / r;
    add(new THREE.CylinderGeometry(top, r, h, 24, 1, true, a - span / 2, span).translate(0, y, 0), 0xffffff, stamp);
  }
  function finish() {
    for (const [pieces, material] of [[plain, materials.paint], [printed, materials.ink]]) {
      if (!pieces.length) continue;
      const mesh = new THREE.Mesh(mergeGeometries(pieces), material);
      mesh.castShadow = mesh.receiveShadow = true;
      part.add(mesh);
    }
  }
  return { add, tube, profile, block, panel, rod, label, finish };
}

function buildCore(core, materials) {
  const { add, tube, profile, block, panel, rod, finish } = batch(core, materials);
  // Engine section and aft heat shield.
  tube(2.65, 3.15, 4.09, graphite, 4.21);
  tube(3.15, 10.45, 4.16, white);
  tube(3.27, 3.44, 4.21, aluminum);
  tube(10.42, 10.72, 4.22, brass);
  around(28, (a, i) => {
    panel(4.155, a, 6.79, .052, 6.45, .05, aluminum);
    panel(4.16, a, 4.10, .28, .45, .065, i % 3 ? steel : black);
    if (i % 7 === 0) panel(4.19, a, 5.27, 1.07, 1.82, .28, pearl);
  });
  const engines = [];
  around(4, a => {
    const { x, z } = radial(2.08, a + PI / 4, 0);
    profile([[.15, 1.12], [.9, .99], [1.65, .78], [2.3, .45], [2.74, .39]], graphite, x, z, 24);
    profile([[.2, 1.07], [1.2, .85], [2.37, .32], [2.37, 0]], black, x, z, 24);
    for (const [y, r] of [[.15, 1.135], [.41, 1.098], [1.08, .97], [1.68, .8]]) {
      profile([[y, r], [y + .073, r - .022]], steel, x, z, 24);
    }
    tube(2.16, 2.75, .65, aluminum, .82, x, z, 20);
    engines.push(group(core, 'RS-25', x, .15 - core.position.y, z));
  });

  // Sprayed insulation, two tanks, intertank stringers and forward skirt.
  function tank(y, top, r, end, tint) {
    add(new THREE.CylinderGeometry(end, r, top - y, 64, 1, true).translate(0, (y + top) / 2, 0), tint, 'foam');
  }
  tank(10.69, 44.92, 4.17, 4.17, 0xf48a3f);
  tank(51.22, 62.35, 4.17, 4.17, 0xe98239);
  tube(44.87, 51.32, 4.14, 0xb4521b);
  around(88, a => panel(4.15, a, 48.1, .121, 6.33, .18, 0xf49740));
  for (const y of [44.74, 45.12, 47.88, 50.99, 51.4, 61.85, 62.38, 64.88]) {
    tube(y, y + .117, 4.265, y === 62.38 ? brass : copper);
  }
  tube(62.3, 65, 4.18, 0xcd6927);
  tank(64.99, 72.73, 4.18, 2.63, 0xea8238);
  profile([[72.54, 2.658], [72.67, 2.7], [72.77, 2.7], [72.77, 2.57], [72.54, 2.57]], steel);
  for (const a of [0, PI]) {
    rod(radial(4.22, a, 8.0), radial(4.37, a, 46.9), .164, copper);
    for (let i = 0; i < 9; i++) panel(4.27 + i * .017, a, 8.81 + i * 4.57, .5, .24, .4, steel);
    rod(radial(3.81, a, 6.6), radial(4.22, a, 8), .19, brass);
    rod(radial(4.37, a, 46.75), radial(4.07, a, 48.5), .47, aluminum, .19);
    for (const side of [-1, 1]) {
      panel(4.2, a + side * .32, 27.4, .16, 33.5, .14, 0xc6632b);
      panel(4.21, a + side * .32, 14.7, .19, 6.5, .17, pearl);
      for (const top of [-1, 1]) {
        panel(4.195, a + side * .054, 64.19 + top * .22, .46, .46, .023, side === top ? white : black);
      }
    }
  }
  for (const side of [-1, 1]) {
    for (const y of [5, 7.1, 47]) block(side * 4.35, y, 0, 1.6, .67, 1.7, aluminum);
  }
  finish();
  return engines;
}

function buildBooster(booster, materials) {
  const { tube, profile, block, finish } = batch(booster, materials, new THREE.Vector3(0, booster.position.y, 0));
  profile([[0, 1.52], [.91, 1.22], [1.94, .67]], graphite);
  profile([[0, 1.54], [.14, 1.5]], steel);
  profile([[1.85, 2.21], [2.12, 2.21], [4.5, 1.85], [4.67, 1.85]], pearl);
  profile([[1.83, 2.21], [2.02, 2.21]], aluminum);
  tube(2.02, 2.12, 2.18, graphite);
  tube(4.5, 46.27, 1.824);
  around(12, (a, i) => {
    const p = radial(2, a, 2.77);
    block(p.x, p.y, p.z, .17, 1.46, .39, i % 3 ? aluminum : steel, a);
    const q = radial(1.836, a, 3.91);
    block(q.x, q.y, q.z, .33, .37, .095, graphite, a);
  });
  for (const y of [4.54, 6.35, 7.91, 9.91, 13.13, 17.22, 21.34, 25.45, 29.53, 33.67, 37.8, 41.9, 46.01, 47.67]) {
    tube(y, y + .13, 1.872, [4.54, 9.91].includes(y) ? brass : graphite);
    tube(y + .13, y + .28, 1.865, y < 10 || y > 41 ? pearl : white);
  }
  // Roll patterns and motor segment joints on each side of the solids.
  for (const sign of [-1, 1]) {
    for (const y of [15.17, 23.39, 31.58, 39.83]) {
      for (const side of [-1, 1]) block(side * .18, y + side * .79, sign * 1.824, .35, 1.49, .045, black);
    }
    block(sign * 1.81, 24, 0, .18, 38.9, .3, pearl);
  }
  for (const y of [15.52, 31.53, 43.68]) {
    around(38, (a, i) => {
      const p = radial(1.815, a, y + (i % 2) * .29);
      block(p.x, p.y, p.z, .30, .30, .049, black, a);
    });
  }
  tube(46.21, 48.91, 1.844, pearl);
  tube(48.86, 49.08, 1.89, graphite);
  profile([[49.05, 1.84], [49.3, 1.82], [53.95, .32], [54.17, .2], [54.24, 0]], white);
  for (const sign of [-1, 1]) {
    block(0, 51.51, sign * 1.115, .44, .47, .115, graphite);
  }
  finish();
  return group(booster, 'Solid motor', 0, -booster.position.y, 0);
}

function buildICPS(upper, materials) {
  const { tube, profile, panel, rod, label, finish } = batch(upper, materials);
  profile([[67.22, 1.16], [68.2, .84], [68.89, .26], [69.45, .28]], graphite);
  tube(68.81, 69.35, .41, brass);
  tube(69.35, 69.76, .78, steel, 1.45);
  tube(69.76, 70.92, 1.43, pearl);
  tube(70.92, 71.17, 1.47, steel);
  tube(71.17, 72.48, 1.03, brass, 1.87);
  tube(72.48, 72.77, 1.87, aluminum, 2.53);
  tube(72.77, 75.64, 2.54, white);
  tube(75.62, 77.6, 2.48, pearl, 2.70);
  for (const y of [72.82, 73.26, 75.3, 75.57, 77.44]) tube(y, y + .09, y < 77 ? 2.60 : 2.74, steel);
  around(12, (a, i) => {
    rod(radial(1.44, a, 70.9), radial(2.39, a + .19, 72.76), .07, aluminum);
    rod(radial(1.44, a, 70.9), radial(2.39, a - .19, 72.76), .07, pearl);
    panel(2.60, a, 76.88, .32, .42, .14, i % 2 ? graphite : aluminum);
    if (i % 3 === 1) rod(radial(1.37, a, 69.62), radial(.54, a, 68.98), .088, brass);
  });
  label('flag', 2.565, .32, 74.40, 2.44, 1.25);
  label('usa', 2.57, .32, 73.58, 2.67, .4);
  finish();

  const bell = group(upper, 'RL10 nozzle extension', 0, -6, 0);
  const skirt = batch(bell, materials, new THREE.Vector3());
  skirt.profile([[0, 1.34], [.19, 1.32], [1.37, 1.154]], graphite);
  for (const y of [0, .26, 1.21]) skirt.profile([[y, 1.36 - y * .14], [y + .057, 1.35 - y * .14]], steel);
  skirt.finish();
  return group(bell, 'RL10', 0, 0, 0);
}

function buildLas(las, materials) {
  const { profile, tube, panel, rod, label, finish } = batch(las, materials);
  profile([[81.9, 2.77], [82.39, 2.77], [83.24, 2.58], [86.45, 1.17], [89.95, .54]], white);
  profile([[81.9, 2.8], [81.99, 2.8]], steel);
  label('flag', 2.19, 0, 84.55, 1.05, .52, 1.96);
  label('usa', 2.26, 0, 84.14, 1.33, .2, 2.17);
  tube(89.93, 96.86, .47);
  for (const y of [90, 91.94, 93.14, 96.62]) tube(y, y + .104, .495, aluminum);
  tube(96.86, 98, .46, white, .047);
  around(4, a => {
    rod(radial(.27, a + PI / 4, 92.4), radial(1.05, a + PI / 4, 91.56), .19, white, .32, 12);
    rod(radial(1.05, a + PI / 4, 91.56), radial(1.1, a + PI / 4, 91.5), .32, graphite, .32, 12);
    panel(.47, a, 93.42, .17, .24, .045, graphite);
  });
  finish();
}

function buildFairing(fairing, a, index, materials) {
  const { profile, panel, label, finish } = batch(fairing, materials);
  const sweep = TAU / 3;
  profile([[77.54, 2.70], [77.54, 2.765], [81.92, 2.765], [81.92, 2.70]], white, 0, 0, 28, a - sweep / 2, sweep);
  for (const side of [-1, 1]) {
    panel(2.706, a + side * 1.034, 79.73, .063, 4.38, .13, aluminum);
    panel(2.768, a + side * .57, 78.1, .17, .57, .084, steel);
  }
  label(index === 1 ? 'esa' : 'nasa', 2.8, a, 80.29, 2.22, index === 1 ? .77 : 2.22);
  finish();
}

function buildOrion(orion, materials) {
  const { tube, profile, panel, rod, label, finish } = batch(orion, materials);
  // Service module, radiator panels and auxiliary thrusters.
  profile([[76.5, .64], [76.88, .50], [77.68, .24]], graphite);
  tube(77.52, 77.96, 1.76, steel);
  tube(77.96, 81.21, 1.72, pearl);
  tube(81.17, 81.43, 1.87, brass, 2.33);
  tube(81.42, 81.99, 2.37);
  around(4, a => {
    panel(1.83, a, 79.55, 1.12, 2.92, .26, white);
    panel(1.77, a + PI / 4, 81.08, .48, .29, .32, steel);
    for (const side of [-1, 1]) {
      panel(1.98, a + side * .253, 79.55, .087, 2.94, .16, brass);
      rod(radial(1.47, a + side * .18, 77.6), radial(1.55, a + side * .18, 77.12), .064, graphite, .136);
    }
    panel(1.86, a, 80.75, .73, .33, .41, steel);
    label('esa', 2.12, a, 79.73, .96, .34);
  });
  // Heat shield, reflective tile gores, cockpit windows and docking collar.
  tube(81.96, 82.24, 2.34, graphite, 2.50);
  tube(82.24, 82.45, 2.50, aluminum);
  around(24, (a, i) => {
    profile([[82.43, 2.5], [85.27, 1.17]], [pearl, steel, aluminum, 0x8796a5][i % 4], 0, 0, 3, a, TAU / 24);
    panel(2.49, a, 82.35, .17, .10, .045, graphite);
  });
  for (const a of [-1.03, -.31, .31, 1.03]) {
    for (const [r, w, h, tint] of [[1.80, .62, .65, pearl], [1.84, .5, .54, black]]) {
      profile([[83.99 - h / 2, r + h * .234], [83.99 + h / 2, r - h * .234]], tint, 0, 0, 6, a - w / 2 / r, w / r);
    }
  }
  tube(85.25, 85.39, 1.19, steel);
  tube(85.39, 85.67, .87, graphite);
  tube(85.67, 85.77, .83, brass);
  tube(85.76, 85.79, .65, black);
  finish();
}

// Three 2.13 × 1.92 m hinged panels on each of the four solar wings.
function buildWings(orion, materials) {
  const template = new THREE.Group();
  const { add, block, finish } = batch(template, materials);
  add(new THREE.PlaneGeometry(2.1, 1.89).rotateX(-PI / 2).translate(1.065, 0, 0), 0xffffff, 'cells');
  for (const side of [-1, 1]) {
    block(1.065, 0, side * .945, 2.13, .053, .03, aluminum);
    block(1.065 + side * 1.044, 0, 0, .036, .053, 1.92, brass);
    block(0, 0, side * .68, .11, .075, .16, graphite);
  }
  finish();
  const wings = [];
  around(4, a => {
    const azimuth = a + PI / 4;
    const p = radial(1.84, azimuth, 81.08 - orion.position.y);
    const base = group(orion, 'Solar array drive', ...p);
    base.rotation.y = azimuth - PI / 2;
    const pivot = group(base, 'Boom', 0, 0, 0);
    const boom = batch(pivot, materials);
    boom.block(.49, 0, 0, 1.03, .15, .19, brass);
    boom.block(.92, 0, 0, .14, .106, 1.48, aluminum);
    boom.finish();
    const panels = [template.clone(), template.clone(), template.clone()];
    panels.forEach((leaf, i) => {
      (i === 0 ? pivot : panels[i - 1]).add(leaf);
      leaf.position.x = i === 0 ? .985 : 2.13;
    });
    wings.push({ pivot, panels, azimuth });
  });
  return progress => {
    const unfold = THREE.MathUtils.smoothstep(progress, .19, 1);
    const raise = THREE.MathUtils.smoothstep(progress, 0, .67);
    const turn = THREE.MathUtils.smoothstep(progress, .57, 1);
    for (const { pivot, panels, azimuth } of wings) {
      pivot.rotation.z = (raise - 1) * PI / 2 + turn * .22 * Math.cos(azimuth);
      panels[0].rotation.x = turn * .70 * Math.sign(Math.sin(azimuth));
      panels[1].rotation.z = (1 - unfold) * (PI - .066);
      panels[2].rotation.z = (1 - unfold) * (.132 - PI);
    }
  };
}

export function createVehicle() {
  const root = new THREE.Group();
  const surface = { vertexColors: true, side: THREE.DoubleSide, roughness: .57, metalness: .12 };
  const materials = {
    paint: new THREE.MeshStandardMaterial(surface),
    ink: new THREE.MeshStandardMaterial({ ...surface, map: markings(), alphaTest: .36 }),
  };
  const core = group(root, 'Core and launch vehicle stage adapter', 0, 35, 0);
  const engines = buildCore(core, materials);
  const left = group(root, 'Left booster', -6.34, 27, 0);
  const motor = buildBooster(left, materials);
  const right = left.clone();
  right.name = 'Right booster';
  right.position.x = 6.34;
  root.add(right);
  const boosters = [left, right];
  const solids = [motor, right.getObjectByName(motor.name)];
  const upper = group(root, 'Interim Cryogenic Propulsion Stage', 0, 73, 0);
  const rl10 = buildICPS(upper, materials);
  const las = group(root, 'Launch abort system', 0, 86, 0);
  buildLas(las, materials);
  const fairings = [0, TAU / 3, -TAU / 3].map((a, i) => {
    const panel = group(root, 'Service module fairing', ...radial(2.30, a, 79.8));
    buildFairing(panel, a, i, materials);
    return panel;
  });
  const orion = group(root, 'Orion', 0, 81.8, 0);
  buildOrion(orion, materials);
  const spread = buildWings(orion, materials);
  function deploy(wings = 0, extension = 0) {
    spread(wings);
    rl10.parent.position.y = -6 - 1.23 * THREE.MathUtils.clamp(extension, 0, 1);
  }
  deploy();
  return { root, core, boosters, fairings, las, upper, orion, engines, solids, rl10, deploy };
}
