// Interactive project filters and mobile navigation
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

// Three.js hero sculpture. The page remains readable if WebGL/CDN is unavailable.
const host = document.getElementById('scene');
if (host && window.THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, host.clientWidth / host.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 7.2);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 0.65));
  const key = new THREE.PointLight(0xb4ff5c, 3.2, 20); key.position.set(3, 3, 5); scene.add(key);
  const rim = new THREE.PointLight(0x4e9a35, 2.5, 20); rim.position.set(-4, -2, 2); scene.add(rim);

  const group = new THREE.Group(); scene.add(group);
  const geometry = new THREE.TorusKnotGeometry(1.15, 0.36, 220, 32, 2, 5);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x9de84b, metalness: 0.72, roughness: 0.19,
    clearcoat: 1, clearcoatRoughness: 0.12
  });
  const knot = new THREE.Mesh(geometry, material); group.add(knot);
  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.95, 1),
    new THREE.MeshBasicMaterial({ color: 0xb4ff5c, wireframe: true, transparent: true, opacity: 0.12 })
  );
  group.add(wire);
  const particles = new THREE.Group(); scene.add(particles);
  for (let i = 0; i < 90; i++) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.012 + Math.random()*0.018, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xb4ff5c, transparent: true, opacity: 0.65 }));
    dot.position.set((Math.random()-.5)*7, (Math.random()-.5)*5, (Math.random()-.5)*3);
    particles.add(dot);
  }
  let mx = 0, my = 0;
  host.addEventListener('pointermove', e => {
    const r = host.getBoundingClientRect();
    mx = ((e.clientX-r.left)/r.width-.5)*0.8;
    my = ((e.clientY-r.top)/r.height-.5)*0.6;
  });
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h);
  }
  window.addEventListener('resize', resize);
  function animate(t) {
    requestAnimationFrame(animate);
    group.rotation.y += (mx-group.rotation.y)*0.025 + 0.002;
    group.rotation.x += (my-group.rotation.x)*0.025 + 0.001;
    wire.rotation.x = -group.rotation.x*0.6;
    wire.rotation.y = -group.rotation.y*0.6;
    particles.rotation.y = t*0.000035;
    renderer.render(scene, camera);
  }
  animate(0);
}
