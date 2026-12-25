const petalLayer = document.getElementById('petalLayer');
const music = document.getElementById('music');

// Pétalos decorativos: se crean al cargar la página.
for (let i = 0; i < 19; i++) {
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDuration = `${13 + Math.random() * 15}s`;
  petal.style.animationDelay = `${-Math.random() * 25}s`;
  petal.style.opacity = `${0.25 + Math.random() * 0.4}`;
  petalLayer.appendChild(petal);
}

// Los móviles suelen bloquear el audio automático.
// Se intenta al abrir y, si no está permitido, se inicia con el primer toque.
async function startMusic() {
  if (!music || !music.paused) return;
  try {
    await music.play();
    document.removeEventListener('pointerdown', startMusic);
    document.removeEventListener('keydown', startMusic);
  } catch (error) {
    // El navegador espera una interacción del usuario.
  }
}
window.addEventListener('load', startMusic);
document.addEventListener('pointerdown', startMusic);
document.addEventListener('keydown', startMusic);
