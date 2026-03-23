const scene = new THREE.Scene();

/* Detectar dispositivo */
const esMovil = window.innerWidth < 768;

/* Ajuste automático */
const config = {
  estrellas: esMovil ? 300 : 800,
  flores: esMovil ? 40 : 80,
  frases: esMovil ? 15 : 30,
  tamaño: esMovil ? 70 : 100
};

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

/* Render optimizado */
const renderer = new THREE.WebGLRenderer({
  antialias: !esMovil /* menos carga en móvil */
});

renderer.setPixelRatio(window.devicePixelRatio * (esMovil ? 0.7 : 1));
renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

/* Luz */
scene.add(new THREE.AmbientLight(0xffffff, 1));

/* Estrellas */
const geo = new THREE.SphereGeometry(0.05, 6, 6);
const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });

for (let i = 0; i < config.estrellas; i++) {
  const star = new THREE.Mesh(geo, mat);

  star.position.set(
    (Math.random() - 0.5) * 80,
    (Math.random() - 0.5) * 80,
    (Math.random() - 0.5) * 80
  );

  scene.add(star);
}

/* Crear texto */
function crearTexto(texto, size) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = size * 4;
  canvas.height = size * 2;

  ctx.fillStyle = "yellow";
  ctx.font = size + "px Arial";
  ctx.fillText(texto, 20, size);

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({ map: texture });

  const sprite = new THREE.Sprite(material);
  sprite.scale.set(5, 2, 1);

  return sprite;
}

/* Flores */
for (let i = 0; i < config.flores; i++) {
  let flor = crearTexto("🌻", config.tamaño);

  flor.position.set(
    (Math.random() - 0.5) * 50,
    (Math.random() - 0.5) * 50,
    (Math.random() - 0.5) * 50
  );

  scene.add(flor);
}

/* Frases */
const frases = [
  " Eres un sol  ",
  " mi vida ",
  " te adoro",
  " contigo siempre",
  " Brilla",
  " te amo ",
  " mua ",
  " hermosa ",
];

for (let i = 0; i < config.frases; i++) {
  let texto = crearTexto(
    frases[Math.floor(Math.random() * frases.length)],
    esMovil ? 30 : 40
  );

  texto.position.set(
    (Math.random() - 0.5) * 60,
    (Math.random() - 0.5) * 60,
    (Math.random() - 0.5) * 60
  );

  scene.add(texto);
}

/* Cámara */
camera.position.z = esMovil ? 35 : 30;

/* Interacción */
let targetX = 0;
let targetY = 0;

function mover(x, y) {
  targetX = (x / window.innerWidth - 0.5) * 2;
  targetY = (y / window.innerHeight - 0.5) * 2;
}

/* Mouse */
document.addEventListener("mousemove", (e) => mover(e.clientX, e.clientY));

/* Touch (celular) */
document.addEventListener("touchmove", (e) => {
  mover(e.touches[0].clientX, e.touches[0].clientY);
});

/* Animación */
function animate() {
  requestAnimationFrame(animate);

  scene.rotation.y += esMovil ? 0.0015 : 0.002;

  camera.position.x += (targetX * 10 - camera.position.x) * 0.05;
  camera.position.y += (-targetY * 10 - camera.position.y) * 0.05;

  camera.lookAt(scene.position);

  renderer.render(scene, camera);
}

animate();

/* Responsive real */
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});