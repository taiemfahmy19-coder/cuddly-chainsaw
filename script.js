const cursor = document.querySelector('.cursor');
const hero = document.querySelector('.hero');
const grid = document.querySelector('.grid-overlay');

window.addEventListener('mousemove', (event) => {
  const { clientX, clientY } = event;
  cursor.style.left = `${clientX}px`;
  cursor.style.top = `${clientY}px`;

  const xOffset = (clientX / window.innerWidth - 0.5) * 35;
  const yOffset = (clientY / window.innerHeight - 0.5) * 35;

  hero.style.transform = `translate3d(${xOffset * 0.08}px, ${yOffset * 0.08}px, 0)`;
  grid.style.transform = `translate3d(${xOffset * -0.35}px, ${yOffset * -0.35}px, 0)`;
});

const tiltCards = document.querySelectorAll('.tilt-card');
tiltCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
  });
});

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero-content > *', {
    opacity: 0,
    y: 45,
    duration: 1,
    stagger: 0.14,
    ease: 'power3.out',
  });

  gsap.utils.toArray('.section').forEach((section) => {
    gsap.from(section.querySelectorAll('h2, .card, .video-card, .cta-btn'), {
      scrollTrigger: {
        trigger: section,
        start: 'top 78%',
      },
      opacity: 0,
      y: 35,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power2.out',
    });
  });
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById('three-bg'),
  alpha: true,
  antialias: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 11;

const particleGeometry = new THREE.BufferGeometry();
const particleCount = 750;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount * 3; i += 3) {
  positions[i] = (Math.random() - 0.5) * 24;
  positions[i + 1] = (Math.random() - 0.5) * 16;
  positions[i + 2] = (Math.random() - 0.5) * 20;
}
particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMaterial = new THREE.PointsMaterial({
  color: 0x6a7dff,
  size: 0.05,
  transparent: true,
  opacity: 0.75,
});
const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

const torus = new THREE.Mesh(
  new THREE.TorusKnotGeometry(1.1, 0.34, 128, 16),
  new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0x19125a,
    metalness: 0.78,
    roughness: 0.25,
  })
);
torus.position.set(-3.5, 1.2, -3);
scene.add(torus);

const octa = new THREE.Mesh(
  new THREE.OctahedronGeometry(1.1),
  new THREE.MeshStandardMaterial({
    color: 0x00c8ff,
    emissive: 0x0c1f4d,
    wireframe: true,
  })
);
octa.position.set(3.6, -1.1, -4);
scene.add(octa);

const ambientLight = new THREE.AmbientLight(0x5c65ff, 0.7);
const pointLight = new THREE.PointLight(0xbe6cff, 2.2);
pointLight.position.set(1, 3, 6);
scene.add(ambientLight, pointLight);

window.addEventListener('mousemove', (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 0.4;
  const y = (event.clientY / window.innerHeight - 0.5) * 0.4;
  camera.position.x = x;
  camera.position.y = -y;
});

function animate() {
  requestAnimationFrame(animate);
  particles.rotation.y += 0.0008;
  particles.rotation.x += 0.0003;
  torus.rotation.x += 0.004;
  torus.rotation.y += 0.005;
  octa.rotation.x += 0.003;
  octa.rotation.z += 0.0045;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
