import * as THREE from './three.module.min.js';
import { createVehicle } from './vehicle.js';
import { createPad } from './pad.js';
import { createExhaust } from './exhaust.js';
import { createWorlds } from './worlds.js';
import { ramp } from './timeline.js';

// Recede and tumble after separation. Offsets are in metres, relative
// to the vehicle axis, before the camera tracks the next active stage.
function stage(vehicle, f) {
  const { split, panels, tower, core, upper } = f;
  vehicle.boosters.forEach((booster, i) => {
    const side = i ? 1 : -1;
    booster.visible = split < 1;
    booster.position.set(side * (6.34 + 30 * split), 27 - 80 * split ** 2, -62 * split);
    booster.rotation.set(.4 * split, side * split, -.72 * side * split);
    booster.scale.setScalar(1 - ramp(split, .5, 1));
  });
  vehicle.fairings.forEach((panel, i) => {
    const a = [0, 2.0943951, -2.0943951][i];
    const radius = 2.30 + 30 * panels;
    panel.visible = panels < 1;
    panel.position.set(radius * Math.sin(a), 79.8 - 37 * panels ** 2, radius * Math.cos(a));
    panel.rotation.set(4 * panels * Math.cos(a), panels * 2, -4 * panels * Math.sin(a));
    panel.scale.setScalar(1 - ramp(panels, .46, 1));
  });
  vehicle.las.visible = tower < 1;
  vehicle.las.position.set(-27 * tower ** 2, 86 + 61 * tower, -20 * tower);
  vehicle.las.rotation.z = .84 * tower;
  vehicle.las.scale.setScalar(1 - ramp(tower, .52, 1));

  vehicle.core.visible = core < 1;
  vehicle.core.position.set(13 * core ** 2, 35 - 79 * core, -36 * core);
  vehicle.core.rotation.set(-.36 * core, .7 * core, .32 * core ** 2);
  vehicle.core.scale.setScalar(1 - ramp(core, .59, 1));
  vehicle.upper.visible = upper < 1;
  vehicle.upper.position.set(5 * upper ** 2, 73 - 27 * upper, -19 * upper);
  vehicle.upper.rotation.set(-upper * .42, 1.5 * upper, upper * .26);
  vehicle.upper.scale.setScalar(1 - ramp(upper, .53, 1));

  vehicle.orion.visible = panels > 0;
  vehicle.deploy(f.wings, f.nozzle);
}

export function createScene(canvas, invalidate) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return null;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  renderer.autoClear = false;
  const worlds = createWorlds(invalidate);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, .5, 1200);
  const vehicle = createVehicle();
  const pad = createPad();
  const pivot = new THREE.Group();
  pivot.add(vehicle.root);
  const sun = new THREE.DirectionalLight(0xfff0da, 2.55);
  sun.position.set(-6, 7, 5);
  const rim = new THREE.DirectionalLight(0xb0dcff, 2.45);
  rim.position.set(3, 3, -4);
  const bounce = new THREE.PointLight(0xff802b, 0, 29);
  bounce.position.y = -3;
  vehicle.root.add(bounce);
  scene.add(pivot, pad.root, sun, rim, new THREE.HemisphereLight(0xe2eeff, 0x8793ad, 1.43));
  const exhaust = createExhaust(scene, vehicle, pad);

  function draw(f) {
    const { time, width, height, dpr, scale, center } = f;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      renderer.setSize(width * dpr, height * dpr, false);
    }
    // Off-axis projection keeps the local perspective of a tracking camera
    // while allowing the rocket to traverse the entire transparent viewport.
    const distance = 280;
    camera.position.z = distance;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(height / (2 * distance * scale)));
    camera.setViewOffset(width, height, width / 2 - f.x, height / 2 - f.y, width, height);
    const lift = ramp(time, .58, 1.75);
    const orbit = ramp(time, 2.66, 3.97);
    const roll = .24 - .56 * lift + .86 * ramp(time, 1.67, 2.96)
      - .62 * orbit + .46 * f.upper + .7 * Math.sin((time - 5) * 2) * ramp(time, 5, 6) + f.orbit;
    pivot.rotation.set(f.tilt, roll, -f.angle, 'ZXY');
    vehicle.root.position.y = -center;
    stage(vehicle, f);
    bounce.intensity = (f.fire * 42 + f.solids * 112) * (1 - f.core);

    pad.root.rotation.set(-.08, .24 + f.orbit, 0, 'ZXY');
    pad.root.position.set(0, -49, 0).applyQuaternion(pad.root.quaternion);
    pad.root.position.x += (f.startX - f.x) / scale;
    pad.root.position.y += (f.y - f.startY) / scale;
    pad.update((time - .42) * 15, f.reduced ? 0 : 1 - ramp(time, .56, 1.04));

    exhaust(f);
    canvas.style.opacity = f.opacity;
    renderer.clear();
    worlds.draw(renderer, f);
    renderer.render(scene, camera);
  }

  function dispose() {
    worlds.dispose();
    const resources = new Set();
    scene.traverse(item => {
      if (item.isInstancedMesh) resources.add(item);
      if (item.geometry) resources.add(item.geometry);
      if (item.material) {
        resources.add(item.material);
        if (item.material.map) resources.add(item.material.map);
      }
    });
    for (const resource of resources) resource.dispose();
    renderer.dispose();
  }
  return { draw, dispose, orbit: true };
}
