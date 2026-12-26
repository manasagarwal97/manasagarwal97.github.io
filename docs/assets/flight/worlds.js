import * as THREE from './three.module.min.js';

// NASA Blue Marble (SVS 3615) and CGI Moon Kit (SVS 4720).
// Orthographic background pass: independent camera scale, shared sun direction.
export function createWorlds(invalidate) {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 1, 0, .01, 12000);
  camera.position.z = 6000;
  const loader = new THREE.TextureLoader();
  const sphere = new THREE.SphereGeometry(1, 112, 72);
  let active = true;

  function planet(file, ocean) {
    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        atlas: { value: null }, ready: { value: false },
        earth: { value: ocean }, opacity: { value: 1 },
      },
      vertexShader: `
        varying vec3 facing;
        varying vec2 coord;
        void main() {
          facing = normalMatrix * normal;
          coord = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying vec3 facing;
        varying vec2 coord;
        uniform sampler2D atlas;
        uniform bool earth, ready;
        uniform float opacity;
        void main() {
          vec3 n = normalize(facing);
          vec3 light = normalize(vec3(-.66, .48, .52));
          vec3 albedo = ready ? texture2D(atlas, coord).rgb :
            (earth ? vec3(.06,.32,.65) : vec3(.76,.74,.71));
          float sun = dot(n, light);
          float fringe = pow(1.0 - max(0., n.z), 3.);
          vec3 result;
          if (earth) {
            float day = smoothstep(-.2, .27, sun);
            vec3 ground = albedo * vec3(1.05, 1.16, 1.21) + vec3(.006, .05, .12);
            result = mix(ground * vec3(.06,.09,.19), ground, day * (.78 + .22 * sun));
            result += (vec3(.12,.38,.79) * pow(fringe, .48) +
                       vec3(.40,.51,.57) * fringe) * (.25 + .75 * day);
          } else {
            float day = smoothstep(-.12, .22, sun);
            result = (albedo * 1.14 - .046) * (.19 + .85 * day * (.56 + .44 * sun));
            result += vec3(.03,.05,.09) * (1. - day) + vec3(.13,.14,.16) * fringe;
          }
          gl_FragColor = vec4(result, opacity);
        }`,
    });
    const map = loader.load(new URL(file, import.meta.url).href, () => {
      if (!active) return;
      material.uniforms.ready.value = true;
      invalidate();
    });
    map.wrapS = THREE.RepeatWrapping;
    map.anisotropy = 4;
    material.uniforms.atlas.value = map;
    const mesh = new THREE.Mesh(sphere, material);
    scene.add(mesh);
    return {
      move(body, height) {
        mesh.visible = body.opacity > .001;
        mesh.position.set(body.x, height - body.y, 0);
        mesh.rotation.set(ocean ? .20 : -.05, -Math.PI / 2 - body.rotation, ocean ? .39 : -.14, 'ZXY');
        mesh.scale.setScalar(body.radius);
        material.uniforms.opacity.value = body.opacity;
      },
      dispose() { material.dispose(); map.dispose(); },
    };
  }

  const earth = planet('./earth.jpg', true);
  const moon = planet('./moon.jpg', false);
  const atmosphere = new THREE.Mesh(sphere, new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, depthWrite: false,
    uniforms: { opacity: { value: 0 } },
    vertexShader: `
      varying vec3 facing;
      void main() {
        facing = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 facing;
      uniform float opacity;
      void main() {
        vec3 n = normalize(facing);
        float dist = max(0., (length(n.xy) * 1.07 - 1.) * 15.);
        float a = .83 * exp(-5. * dist) * (.7 + .3 * n.y);
        gl_FragColor = vec4(.2,.62,1.,clamp(a * opacity,0.,1.));
      }`,
  }));
  atmosphere.renderOrder = -1;
  scene.add(atmosphere);
  function draw(renderer, frame) {
    if (frame.earth.opacity <= 0) return;
    camera.right = frame.width;
    camera.top = frame.height;
    camera.updateProjectionMatrix();
    earth.move(frame.earth, frame.height);
    moon.move(frame.moon, frame.height);
    atmosphere.scale.setScalar(frame.earth.radius * 1.07);
    atmosphere.position.set(frame.earth.x, frame.height - frame.earth.y, 0);
    atmosphere.material.uniforms.opacity.value = frame.earth.opacity;
    renderer.render(scene, camera);
    renderer.clearDepth();
  }
  function dispose() {
    active = false;
    earth.dispose();
    moon.dispose();
    atmosphere.material.dispose();
    sphere.dispose();
  }
  return { draw, dispose };
}
