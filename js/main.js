/* ───────────────────────────────────────────
   CONFIGURACIÓN — edita aquí lo que necesites
─────────────────────────────────────────── */

// Fecha destino (año, mes-1, día, hora, minuto, segundo)
const TARGET = new Date(2026, 11, 4, 22, 0, 0);

// Carpeta donde están las imágenes
const IMG_FOLDER = 'img/';

// Lista de imágenes de esa carpeta (agrega o quita los que tengas)
const IMAGES = [
  '001.webp',
  '002.webp',
  '003.webp',
  '004.webp',
  '005.webp',
  '006.webp',
  '007.webp',
  '008.webp',
  '009.webp',
  '010.webp',
  '011.webp',
  '012.webp',
  '013.webp',
  '014.webp',
  '015.webp',
];
const SLIDE_DURATION = 5;

/* ── Slides de fondo ── */
const body = document.body;
const slides = IMAGES.map((img, i) => {
  const div = document.createElement('div');
  div.className = 'slide' + (i === 0 ? ' active' : '');
  div.style.backgroundImage = `url('${IMG_FOLDER}${img}')`;
  body.insertBefore(div, body.firstChild);
  return div;
});
let current = 0;
if (slides.length > 1) {
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, SLIDE_DURATION * 1000);
}

/* ── Contador ── */
function pad(n) { return String(n).padStart(2, '0'); }

let arrived = false;
function tick() {
  if (arrived) return;
  const diff = TARGET - new Date();
  if (diff <= 0) {
    arrived = true;
    document.getElementById('arrival-screen').classList.add('show');
    document.querySelector('.wrapper').style.display = 'none';
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').textContent = pad(days);
  document.getElementById('hours').textContent = pad(hours);
  document.getElementById('mins').textContent = pad(mins);
  document.getElementById('secs').textContent = pad(secs);
}

tick();
setInterval(tick, 1000);
