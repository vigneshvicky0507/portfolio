// ============================================
// canvas3d.js — Three.js 3D Background Scene
// ============================================

(function initCanvas3D() {
  const canvas = document.getElementById('bg-canvas');
  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  camera.position.z = 5;

  // ── Particle Field ──────────────────────────────────────────────
  const PARTICLE_COUNT = 1800;
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors    = new Float32Array(PARTICLE_COUNT * 3);
  const sizes     = new Float32Array(PARTICLE_COUNT);

  const palettePrimary = new THREE.Color(0x00ffaa);
  const paletteAccent  = new THREE.Color(0x00d4ff);
  const paletteDim     = new THREE.Color(0x002244);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

    const r = Math.random();
    const col = r < 0.3 ? palettePrimary : r < 0.5 ? paletteAccent : paletteDim;
    colors[i * 3]     = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;

    sizes[i] = Math.random() * 2.5 + 0.5;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('size',     new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.PointsMaterial({
    size: 0.06,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  // ── Wireframe Torus Knot ─────────────────────────────────────────
  const torusGeo = new THREE.TorusKnotGeometry(2.5, 0.6, 120, 20, 2, 3);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0x00ffaa,
    wireframe: true,
    transparent: true,
    opacity: 0.06,
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.position.set(5, 0, -4);
  scene.add(torus);

  // ── Grid Plane ───────────────────────────────────────────────────
  const gridHelper = new THREE.GridHelper(40, 40, 0x003322, 0x001a11);
  gridHelper.position.y = -6;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.35;
  scene.add(gridHelper);

  // ── Icosahedron (floating) ────────────────────────────────────────
  const icosaGeo = new THREE.IcosahedronGeometry(1.2, 1);
  const icosaMat = new THREE.MeshBasicMaterial({
    color: 0x00d4ff,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
  });
  const icosa = new THREE.Mesh(icosaGeo, icosaMat);
  icosa.position.set(-5, 1, -3);
  scene.add(icosa);

  // ── Mouse Interaction ─────────────────────────────────────────────
  const mouse = { x: 0, y: 0 };
  document.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth  - 0.5) * 2;
    mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // ── Scroll-based vertical movement ────────────────────────────────
  let scrollY = 0;
  window.addEventListener('scroll', () => { scrollY = window.scrollY; });

  // ── Animation Loop ─────────────────────────────────────────────────
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Particles drift
    particles.rotation.y = t * 0.03 + mouse.x * 0.05;
    particles.rotation.x = mouse.y * 0.03 + scrollY * 0.0003;

    // Torus knot spin
    torus.rotation.x = t * 0.2;
    torus.rotation.y = t * 0.15 + mouse.x * 0.1;

    // Icosa bob
    icosa.rotation.x = t * 0.3;
    icosa.rotation.z = t * 0.2;
    icosa.position.y = Math.sin(t * 0.7) * 0.5 + 1;

    // Camera subtle drift
    camera.position.x += (mouse.x * 0.3 - camera.position.x) * 0.02;
    camera.position.y += (-mouse.y * 0.2 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    // Grid scroll parallax
    gridHelper.position.z = scrollY * 0.003;

    renderer.render(scene, camera);
  }

  animate();

  // ── Resize Handler ─────────────────────────────────────────────────
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

})();