import * as THREE from './three.module.min.js';
import { clamp, ramp } from './timeline.js';

// The jet has an expanding, rippled boundary, a bright axial core and
// shock diamonds. Each bell carries its own volume as the vehicle rolls.
function jet(parent, radius, length, solid = false) {
  const geometry = new THREE.CylinderGeometry(radius, radius * (solid ? 4.6 : 3.6), length, 20, 16, true);
  geometry.translate(0, -length / 2, 0);
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {
      clock: { value: 0 }, power: { value: 0 },
      edge: { value: solid ? new THREE.Vector3(1, .29, .035) : new THREE.Vector3(.38, .68, 1) },
    },
    vertexShader: `
      uniform float clock;
      varying float depth, rim, ripple;
      void main(){
        depth = 1.0 - uv.y;
        ripple = sin(depth * 39.0 - clock * 66.0 + uv.x * 18.85);
        vec3 p = position;
        p.xz *= 1.0 + depth * (.12 * ripple + .08 * sin(uv.x * 44.0 + clock * 71.0));
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        rim = abs(dot(normalize(normalMatrix * normal), normalize(-view.xyz)));
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      uniform float clock, power;
      uniform vec3 edge;
      varying float depth, rim, ripple;
      void main(){
        float d = depth + ripple * depth * .05;
        float shock = pow(max(cos(35.0 * d + .09 * sin(clock * 55.0)), 0.0), 3.0);
        float heat = smoothstep(.05, .98, rim) * (1.3 - 1.85 * d + .32 * shock);
        vec3 hot = mix(edge, vec3(1.0, .91, .69), smoothstep(.02,.66,heat));
        vec3 color = mix(hot, vec3(1.0), smoothstep(.46,1.0,heat));
        float a = power * smoothstep(.05,.72,rim) * (1.0 - smoothstep(.02,1.0,d));
        gl_FragColor = vec4(color, a);
      }`,
  });
  const mesh = new THREE.Mesh(geometry, material);
  parent.add(mesh);
  return (power, clock) => {
    mesh.visible = power > .01;
    mesh.scale.y = Math.max(.01, power * (.97 + .03 * Math.cos(clock * 53 + radius)));
    material.uniforms.clock.value = clock;
    material.uniforms.power.value = power;
  };
}

function stamp(smoke) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const c = canvas.getContext('2d');
  let seed = 5;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < (smoke ? 55 : 1); i++) {
    const a = rand() * Math.PI * 2, r = smoke ? rand() * 40 : 0;
    const x = 64 + r * Math.cos(a), y = 64 + r * Math.sin(a);
    const size = smoke ? 6 + rand() * 19 : 64;
    const g = c.createRadialGradient(x, y - size * .22, 0, x, y, size);
    g.addColorStop(0, smoke ? '#ffffffaa' : '#fffffff0');
    g.addColorStop(.5, smoke ? '#e2e5eb58' : '#ffffff4a');
    g.addColorStop(1, '#ffffff00');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

export function createExhaust(scene, vehicle, pad) {
  const engines = vehicle.engines.map(bell => jet(bell, 1.09, 32));
  const solids = vehicle.solids.map(bell => jet(bell, 1.52, 57, true));
  const rl10 = jet(vehicle.rl10, 1.33, 15);
  const oms = new THREE.Group();
  vehicle.orion.add(oms);
  oms.position.y = 76.5 - vehicle.orion.position.y;
  const injection = jet(oms, .62, 11);
  const jettison = [-1, 1].map(side => {
    const motor = new THREE.Group();
    vehicle.las.add(motor);
    motor.position.set(side * .87, 5.48, .78);
    motor.rotation.z = side * .61;
    return jet(motor, .32, 11, true);
  });

  const glow = stamp(false);
  function flare(parent, size, tint) {
    const light = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow, color: tint, transparent: true, depthWrite: false,
    }));
    light.scale.setScalar(size);
    light.position.y = -1.4;
    parent.add(light);
    return power => {
      light.visible = power > .01;
      light.material.opacity = power;
    };
  }
  const flares = vehicle.solids.map(bell => flare(bell, 20, 0xff8f31));
  const center = flare(vehicle.root, 24, 0xffc77f);
  const upper = flare(vehicle.rl10, 8, 0x99cfff);
  const orbital = flare(oms, 5, 0x97bdff);

  // A single instanced draw for the expanding banks of steam. Ages come
  // from the playhead so that reversing the flight rewinds the trail too.
  const mist = new THREE.MeshBasicMaterial({ map: stamp(true), transparent: true, depthWrite: false });
  const puffs = new THREE.InstancedMesh(new THREE.PlaneGeometry(), mist, 148);
  puffs.frustumCulled = false;
  puffs.renderOrder = -2;
  scene.add(puffs);
  const transform = new THREE.Object3D();
  const color = new THREE.Color();
  const hot = new THREE.Color(0xff9d36);
  const rand = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
  const anchor = new THREE.Vector3();
  // Hydrogen burn-off igniters shower the nozzle area with sparks while
  // the vehicle is still held down. Each spark follows a short parabola.
  const streaks = new THREE.BufferGeometry();
  const sparks = new THREE.BufferAttribute(new Float32Array(84 * 6), 3);
  streaks.setAttribute('position', sparks);
  const igniters = new THREE.LineSegments(streaks, new THREE.LineBasicMaterial({
    color: 0xffad48, transparent: true, depthWrite: false,
  }));
  igniters.frustumCulled = false;
  pad.root.add(igniters);
  function ignite(f) {
    igniters.visible = !f.reduced && f.elapsed < .86;
    if (!igniters.visible) return;
    igniters.material.opacity = 1 - ramp(f.elapsed, .55, .86);
    for (let i = 0; i < sparks.count; i++) {
      const k = i >> 1;
      const age = (rand(k + 43) + f.elapsed * 3.1) % 1 + (i % 2) * .075;
      const side = k % 2 ? 1 : -1;
      sparks.setXYZ(i, side * (7.2 - age * (6 + rand(k) * 7)),
        .8 + (4 + 11 * rand(k + 13)) * age - 13 * age * age, 3 + 2 * rand(k + 30));
    }
    sparks.needsUpdate = true;
  }

  function steam(f) {
    const t = f.time;
    puffs.visible = !f.reduced && t > .05 && t < 2.3;
    if (!puffs.visible) return;
    vehicle.root.updateWorldMatrix(true, false);
    pad.root.updateWorldMatrix(true, false);
    let count = 0;
    for (let i = 0; i < 148; i++) {
      const side = i % 2 ? 1 : -1;
      const noise = rand(i + 1), offset = rand(i + 49);
      let age, size;
      if (i < 90) {
        age = (t - .05 - noise * .83) / (.55 + .53 * offset);
        if (age <= 0 || age >= 1) continue;
        size = (13 + 30 * rand(i + 91)) * Math.sin(age * Math.PI);
        const spread = age * (24 + 87 * rand(i + 183));
        anchor.set(side * (2 + spread), (16 + offset * 16) * age - 6 + 13 * rand(i + 78), 1 + noise * 22);
        anchor.applyMatrix4(pad.root.matrixWorld);
      } else {
        age = (noise + t / .62) % 1;
        const release = t - age * .62;
        if (release < .42 || release > 1.63) continue;
        size = (16 + age * 32) * (1 - age ** 3) * ramp(t, .42, .75);
        anchor.set(side * (3 + offset * age * 18), -18 - 130 * age, -9 - noise * 5);
        anchor.applyMatrix4(vehicle.root.matrixWorld);
      }
      transform.position.copy(anchor);
      transform.rotation.z = side * (age + 4 * noise);
      transform.scale.set(size * 1.28, size, 1);
      transform.updateMatrix();
      puffs.setMatrixAt(count, transform.matrix);
      color.setHex(0xfffcf5).lerp(hot, clamp(1 - 3.7 * age));
      puffs.setColorAt(count++, color);
    }
    puffs.count = count;
    puffs.instanceMatrix.needsUpdate = true;
    if (count) puffs.instanceColor.needsUpdate = true;
    mist.opacity = .72 * (1 - ramp(t, 1.65, 2.27));
  }

  return f => {
    ignite(f);
    const t = f.reduced ? 0 : f.elapsed;
    engines.forEach((engine, i) => engine(f.fire * ramp(f.time, i * .032, i * .032 + .09), t));
    solids.forEach(motor => motor(f.solids, t));
    flares.forEach(light => light(f.solids));
    center(f.fire * .87);
    rl10(f.burn, t);
    upper(f.burn);
    injection(f.injection, t);
    orbital(f.injection);
    jettison.forEach(motor => motor(ramp(f.time, 2.36, 2.45) * (1 - ramp(f.time, 2.56, 2.79)), t));
    steam(f);
  };
}
