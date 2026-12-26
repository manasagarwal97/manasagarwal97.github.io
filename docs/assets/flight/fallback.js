// The same reversible flight in launcher coordinates for browsers without WebGL2.
export function createFallback(canvas) {
  const c = canvas.getContext('2d');
  const white = ['#687d91', '#d7e1ec', '#fffefa', '#e4e7e8', '#83919e'];
  const orange = ['#713013', '#c36021', '#ffac55', '#f18a39', '#9d4419'];
  const metal = ['#111d2c', '#536378', '#96a4b0', '#455267', '#101a29'];
  const ink = '#202d41';
  let current;
  function texture(file) {
    const image = new Image();
    image.onload = () => { if (current && canvas.isConnected) draw(current); };
    image.src = new URL(file, import.meta.url).href;
    return image;
  }
  const earth = texture('earth.jpg');
  const moon = texture('moon.jpg');

  function gradient(paint, colors) {
    colors.forEach((color, i) => paint.addColorStop(i / (colors.length - 1), color));
    return paint;
  }

  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }

  function globe(body, map) {
    if (!body || body.opacity <= 0 || body.radius <= 0) return;
    const { x, y, radius, rotation = 0 } = body;
    c.save();
    c.globalAlpha *= body.opacity;
    c.translate(x, y);
    c.scale(radius, radius);
    if (map === earth) {
      const air = c.createRadialGradient(0, 0, .97, 0, 0, 1.07);
      box(-1.08, -1.08, 2.16, 2.16, gradient(air, ['#79e1ff00', '#97e8ffb0', '#379bff42', '#348aff00']));
    }
    c.beginPath();
    c.arc(0, 0, 1, 0, Math.PI * 2);
    c.clip();
    if (map.complete && map.naturalWidth) {
      // Wrap longitude at the date line while clipping to the visible disc.
      const shift = -4 * (rotation / (2 * Math.PI) % 1);
      for (const left of [shift - 6, shift - 2, shift + 2]) {
        if (left < 1 && left + 4 > -1) c.drawImage(map, left, -1, 4, 2);
      }
    } else {
      box(-1, -1, 2, 2, map === earth ? '#427cba' : '#c0bfbe');
    }
    const shade = c.createRadialGradient(-.43, -.42, .08, -.38, -.4, 1.54);
    box(-1, -1, 2, 2, gradient(shade, ['#fffbe72b', '#ffffff00', '#0e20371a', '#061125b8', '#010716fa']));
    if (map === earth) {
      const rim = c.createRadialGradient(0, 0, .8, 0, 0, 1);
      box(-1, -1, 2, 2, gradient(rim, ['#5aabff00', '#63b4ff17', '#73d6ff45', '#d9faffc7']));
    }
    c.restore();
  }

  function shell(y, height, radius, top = radius, colors = white) {
    const r = Math.max(top, radius);
    c.fillStyle = gradient(c.createLinearGradient(-r, 0, r, 0), colors);
    c.beginPath();
    c.moveTo(-radius, y);
    c.lineTo(radius, y);
    c.lineTo(top, y + height);
    c.lineTo(-top, y + height);
    c.closePath();
    c.fill();
    c.stroke();
  }

  function plume(x, y, r, power, solid = false) {
    if (power <= 0) return;
    c.save();
    c.translate(x, y);
    c.scale(r, r);
    c.globalAlpha *= power;
    const glow = solid ? '#ff7626' : '#4684ff';
    c.fillStyle = gradient(c.createRadialGradient(0, -2, 0, 0, -2, 5), ['#fffbd2', glow + '88', glow + '00']);
    c.fillRect(-5, -7, 10, 10);
    const length = (solid ? 31 : 19) * power;
    c.fillStyle = gradient(c.createLinearGradient(0, 0, 0, -length), ['#ffffff', '#fff4bd', glow + 'db', glow + '00']);
    c.beginPath();
    c.moveTo(-1, 0);
    c.bezierCurveTo(-1.25, -3, -3, -length * .55, 0, -length);
    c.bezierCurveTo(3, -length * .55, 1.25, -3, 1, 0);
    c.fill();
    c.restore();
  }

  function draw(f) {
    current = f;
    const { width, height, dpr, center, scale, split, core, panels, tower, wings, upper } = f;
    const w = Math.round(width * dpr), h = Math.round(height * dpr);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, width, height);
    c.globalAlpha = f.opacity;
    globe(f.earth, earth);
    globe(f.moon, moon);
    c.translate(f.x, f.y);
    c.rotate(f.angle);
    c.scale(scale, -scale);
    c.translate(0, -center);
    c.lineWidth = Math.max(.09, .66 / scale);
    c.strokeStyle = '#142033b0';
    const time = f.reduced ? 0 : f.time;
    const flicker = .95 + .05 * Math.sin(time * 51);

    // A deterministic trail so seeking backward also reverses the exhaust.
    if (f.solids > 0) {
      c.save();
      for (let i = 0; i < 30; i++) {
        const u = (i / 30 + time * .86) % 1;
        const r = 6 + u * 24, x = Math.sin(i * 8) * (5 + u * 10), y = -14 - u * 95;
        c.globalAlpha = f.opacity * f.solids * .4 * (1 - u);
        c.fillStyle = gradient(c.createRadialGradient(x, y, 0, x, y, r), ['#fff6dd', '#c8cdd5', '#a7b6cc00']);
        c.fillRect(x - r, y - r, 2 * r, 2 * r);
      }
      c.restore();
    }

    if (upper < 1) {
      c.save();
      c.globalAlpha *= 1 - upper;
      c.translate(2 * upper, -21 * upper);
      const exit = 67 - 1.3 * f.nozzle;
      plume(0, exit, 1, f.burn * flicker);
      shell(exit, 70 - exit, 1.15, .4, metal);
      shell(70, 2.72, 1.55, 2.6, metal);
      shell(72.72, 3.9, 2.62);
      for (const y of [73, 73.4, 75.2, 76.1]) box(-2.62, y, 5.24, .12, ink);
      c.restore();
    }

    if (core < 1) {
      c.save();
      c.globalAlpha *= 1 - core * core;
      c.translate(-5 * core, -72 * core);
      c.rotate(.11 * core);
      for (const side of [-1, 1]) {
        plume(side * 1.65, 0, 1.22, f.fire * flicker);
        c.save();
        c.translate(side * 1.65, 0);
        shell(0, 3, 1.18, .54, metal);
        c.restore();
      }
      shell(3, 7.6, 4.16);
      shell(10.6, 54.4, 4.16, 4.16, orange);
      shell(65, 7.72, 4.16, 2.62, orange);
      for (let i = -4; i < 4; i += .36) box(i, 45, .14, 6.3, '#833211a0');
      for (const y of [10.7, 44.8, 51.3, 62.3, 64.9]) box(-4.16, y, 8.32, .24, '#743216');
      box(-.24, 7.5, .48, 40, '#ad541d');
      for (let y = 8; y < 48; y += 5) box(-.38, y, .76, .32, ink);
      c.restore();
    }

    for (const side of [-1, 1]) {
      if (split < 1) {
        c.save();
        c.globalAlpha *= 1 - split * split;
        c.translate(side * (6.34 + 23 * split), -56 * split);
        c.rotate(-side * .52 * split);
        plume(0, 0, 1.56, f.solids * flicker, true);
        shell(0, 2, 1.54, .83, metal);
        shell(2, 3, 2.2, 1.85);
        shell(5, 44, 1.85);
        shell(49, 5.3, 1.85, .12);
        for (let y = 5; y < 48; y += 4.1) box(-1.85, y, 3.7, .23, ink);
        for (let y = 13; y < 42; y += 8.2) box(-.24, y + 1.2, .48, 2.55, ink);
        for (const y of [15.6, 31.6, 43.6]) {
          for (let i = 0; i < 10; i++) box(-1.8 + i * .36, y + i % 2 * .36, .36, .36, ink);
        }
        c.restore();
      }
      for (const dir of [-1, 1]) {
        if (!wings) break;
        c.save();
        c.translate(side * 1.6, 78.8);
        c.scale(side * wings, dir);
        c.rotate(.54);
        box(0, -.13, 8.1, .26, '#d7a453');
        for (let k = 0; k < 3; k++) {
          const x = .95 + k * 2.4;
          box(x, -.86, 2.36, 1.72, '#899bb8');
          for (let i = 0; i < 8; i++) box(x + .04 + i * .29, -.81, .26, 1.62, '#163572');
          box(x, 0, 2.36, .05, '#acbad3');
        }
        c.restore();
      }
    }
    if (f.injection > 0) plume(0, 76.5, .65, f.injection * flicker);
    shell(76.5, 1.25, .66, .26, metal);
    shell(77.55, 3.35, 2, 2, metal);
    shell(77.8, 2.3, 2.06);
    shell(80.9, .64, 2.48, 2.58, metal);
    shell(81.54, 3.64, 2.58, .97);
    shell(85.18, .65, .97, .8, metal);
    for (const side of [-1, 1]) {
      box(side * 1.13 - .27, 82.6, .54, .72, ink);
      if (panels >= 1) continue;
      c.save();
      c.globalAlpha *= 1 - panels;
      c.translate(side * (1.37 + panels * 15), -panels * 11);
      c.translate(0, 79);
      c.rotate(side * panels * 2);
      shell(-2.45, 4.1, 1.37);
      c.restore();
    }
    if (tower < 1) {
      c.save();
      c.globalAlpha *= 1 - tower * tower;
      c.translate(14 * tower, 32 * tower);
      shell(80.65, 6.35, 2.77, 1.18);
      shell(87, 4.85, 1.18, .48);
      shell(91.85, 4.96, .48);
      shell(96.81, 1.19, .48, 0);
      box(-.53, 85, 1.06, .49, '#c43834');
      box(-.53, 85.22, .45, .27, '#173f7a');
      c.restore();
    }
  }
  return { draw };
}
