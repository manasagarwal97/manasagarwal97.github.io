import * as THREE from './three.module.min.js';

const steel = 0x85929e, silver = 0xc3ccd0, white = 0xe6e7df, dark = 0x344354;
const shadow = 0x202e3e, rail = 0xd19a4a, rust = 0xb55234;

// Just one draw per articulated assembly, even with all 18 decks visible.
export function createPad() {
  const root = new THREE.Group();
  const arms = [], tails = [], lamps = [];
  const sides = [-1, 1];
  const steelwork = new THREE.BoxGeometry();
  const finish = new THREE.MeshStandardMaterial({ roughness: .68, metalness: .16, transparent: true });
  const axis = new THREE.Vector3(0, 1, 0);
  const transform = new THREE.Object3D();
  const parts = [];
  function box(color, x, y, z, width, height, depth, direction) {
    transform.position.set(x, y, z);
    transform.scale.set(width, height, depth);
    if (direction) transform.quaternion.setFromUnitVectors(axis, direction.normalize());
    else transform.quaternion.identity();
    transform.updateMatrix();
    parts.push([transform.matrix.clone(), color]);
  }
  function strut(color, x1, y1, z1, x2, y2, z2, size) {
    const dir = new THREE.Vector3(x2 - x1, y2 - y1, z2 - z1);
    box(color, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, size, dir.length(), size, dir);
  }
  function assembly() {
    const mesh = new THREE.InstancedMesh(steelwork, finish, parts.length);
    parts.forEach(([matrix, color], i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, new THREE.Color(color));
    });
    parts.length = 0;
    root.add(mesh);
    return mesh;
  }

  function railing(x1, x2, y, z) {
    for (const h of [.53, 1.07]) box(rail, (x1 + x2) / 2, y + h, z, x2 - x1, .066, .066);
    for (let x = x1; x <= x2; x += 2) box(steel, x, y + .54, z, .08, 1.08, .08);
  }

  // Mobile Launcher 1. Eighteen decks, lift shaft, stairwell, cryogenic risers.
  box(shadow, -15, 54, -12.5, 4.5, 108, 5.4);
  for (const x of [-20, -8]) for (const z of [-17, -5]) {
    box(silver, x, 54, z, .74, 108, .74);
    strut(steel, x + (x === -20 ? -3 : 1), 0, z, x, 15, z, .92);
    box(dark, x, 1.6, z, 1.34, 3.2, 1.34);
  }
  for (let i = 0; i < 18; i++) {
    const y = i * 6, next = y + 6;
    box(dark, -14, next - .35, -11, 12.7, .64, 12.7);
    box(steel, -14, next, -11, 13.2, .19, 13.2);
    box(silver, -14, next - .29, -4.57, 13, .25, .26);
    for (const s of sides) {
      const x = -14 + s * 6, z = -11 + s * 6;
      strut(silver, x, y, -5, -14, next, -5, .34);
      strut(steel, x, y, -17, -14, next, -17, .32);
      strut(silver, -8, y, z, -8, next, -11, .29);
      strut(steel, -20, y, z, -20, next, -11, .29);
      box(dark, x, next - .32, -5, 1.08, 1.05, 1.08);
      box(silver, x, next - .32, -4.44, .8, .64, .08);
    }
    box(i % 3 ? steel : rust, -11.4, y + 1.45, -7.8, 2.8, 2.9, 2.6);
    box(shadow, -11.4, y + 2, -6.47, 2, .65, .09);
    railing(-20, -8, next, -4.41);
    lamps.push([-18, next - .96, -4.35], [-9.5, next - .96, -4.35]);
    if (i % 3 === 2) {
      box(dark, -21, next - .22, -10, 3, .44, 7);
      railing(-22.5, -20, next, -6.55);
      lamps.push([-22.4, next + .36, -6.45]);
    }
  }
  for (let i = 0; i < 4; i++) {
    const h = [93, 101, 63, 76][i];
    box(i % 2 ? silver : dark, -21 + i * 1.25, h / 2, -4, .65, h, .65);
  }

  // Roof hoist and parked white room. Crew access is retracted by T−12 s.
  box(white, -14, 110, -11, 6, 4, 5);
  box(dark, -14, 110.5, -8.46, 5, 1, .1);
  box(steel, -17, 112.6, -11, 15, 1.2, 1.1);
  strut(silver, -24, 113, -11, -14, 116.5, -11, .25);
  box(steel, -14, 115, -11, .36, 6, .36);
  for (const x of [-24, -14, -10]) lamps.push([x, x === -14 ? 118 : 113.5, -11]);
  box(silver, -26, 84, -11, 12, 2.6, 3.4);
  box(white, -32, 84, -11, 3.7, 3.7, 4.2);
  box(dark, -26, 84.28, -9.27, 10, .87, .12);
  for (let x = -30; x < -20; x += 2) box(white, x, 84, -9.15, .24, 2.6, .22);
  strut(steel, -31, 82.8, -11, -20, 78, -11, .47);

  // Two-story launcher base with a 20 × 10 m opening over the flame trench.
  for (const s of sides) {
    box(dark, -4, -3.8, s * 12.8, 50, 7.6, 15.2);
    box(steel, -4, -.22, s * 12.8, 50.2, .44, 15.4);
    box(steel, -4, -7.4, s * 20.5, 50, .42, .57);
    for (let i = 0; i < 13; i++) {
      const x = -28 + i * 4;
      box(steel, x, -3.8, s * 20.5, .24, 7.45, .32);
      if (i < 12) box(shadow, x + 2, -3.9, s * 20.44, 3.6, 5.65, .12);
      if (i % 3 === 0) lamps.push([x, -.78, s * 20.72]);
    }
    railing(-28, 20, 0, s * 20.34);
    // Four support posts under each solid booster.
    for (const u of sides) for (const v of sides) {
      const x = s * 6.34 + u * 1.45;
      strut(dark, x, -1, v * 5.8, x, 1.85, v * 1.59, .76);
      box(silver, x, 1.78, v * 1.59, .88, .34, .88);
    }
  }
  box(steel, -19.5, -3.8, 0, 19, 7.6, 10.4);
  box(steel, 15.5, -3.8, 0, 11, 7.6, 10.4);
  assembly();

  // The umbilicals swing independently about their tower-side hinges.
  const hingeAngle = -Math.atan2(8.4, 7.4);
  for (const [y, radius] of [[46, 4.13], [63.5, 4.13], [72.2, 2.54], [80, 2.54]]) {
    const reach = Math.hypot(7.4, 8.4) - radius;
    box(dark, 0, -.25, 0, 1.5, 4.2, 2.8);
    box(steel, reach / 2, -.88, 0, reach, .39, 2);
    box(silver, reach / 2, .86, 0, reach, .23, 1.92);
    for (const s of sides) {
      box(silver, reach / 2, s * .26, .28, reach, .33, .33);
      for (let i = 0; i < 5; i++) {
        const h = i % 2 ? -.83 : .83;
        strut(steel, reach * i / 5, h, s, reach * (i + 1) / 5, -h, s, .17);
      }
    }
    box(white, reach - .55, 0, 0, 1.1, 1.8, 2.13);
    box(rust, reach - 1.18, 0, 0, .29, 2, 2.18);
    const arm = assembly();
    arm.position.set(-7.4, y, -8.4);
    arms.push(arm);
  }
  for (const s of sides) {
    box(steel, 0, 4.5, 0, 2.6, 9, 2.32);
    box(dark, 0, 8.5, .22, 2.85, 2, 2.9);
    strut(silver, 0, 8, 1, 0, 5.5, 3.26, 1.25);
    const tail = assembly();
    tail.position.set(s * 2.4, 0, -6.7);
    tails.push(tail);
  }
  const lampPoints = new THREE.BufferGeometry();
  lampPoints.setAttribute('position', new THREE.Float32BufferAttribute(lamps.flat(), 3));
  const glow = new THREE.PointsMaterial({ color: 0xffdaad, transparent: true, size: 1.7 });
  root.add(new THREE.Points(lampPoints, glow));

  const smooth = THREE.MathUtils.smoothstep;
  function update(t, opacity = 1) {
    root.visible = opacity > 0;
    finish.opacity = glow.opacity = opacity;
    finish.emissive.setHex(0xff6c2f).multiplyScalar(.06 * smooth(t, -6.36, 0) * (1 - smooth(t, 1, 5)));
    for (let i = 0; i < arms.length; i++) {
      arms[i].rotation.y = hingeAngle + 1.93 * smooth(t, i * .04, 1.65 + i * .24);
    }
    for (const tail of tails) tail.rotation.x = -.52 * smooth(t, -.05, .94);
  }
  update(-12);
  return { root, update };
}
