
// ── Mobile nav ──────────────────────────────
function toggleMobile(){
  document.getElementById('mobileNav').classList.toggle('open');
}

// ── Slideshow ───────────────────────────────
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let autoTimer;

function goToSlide(n){
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function changeSlide(dir){
  clearInterval(autoTimer);
  goToSlide(currentSlide + dir);
  startAuto();
}

function startAuto(){
  autoTimer = setInterval(()=> goToSlide(currentSlide + 1), 5000);
}
startAuto();

// ── Form submit ─────────────────────────────
function handleReserve(e){
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit');
  btn.textContent = 'Reserved ✓';
  btn.style.background = '#4af7c8';
  btn.style.color = '#111';
  setTimeout(()=>{
    btn.textContent = 'Reserve My Table →';
    btn.style.background = '';
    btn.style.color = '';
  }, 3000);
}

// ── Scroll animations ───────────────────────
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible') });
},{threshold:0.1});
document.querySelectorAll('.fade-up, .reveal').forEach(el=>obs.observe(el));

// ── Mini Slideshows Inside Gallery Cards ─────────────────

const slideshowCards = document.querySelectorAll('.slideshow-card');

slideshowCards.forEach(card => {

  const slides = card.querySelectorAll('.card-slides');

  let current = 0;

  setInterval(() => {

    slides[current].classList.remove('active');

    current = (current + 1) % slides.length;

    slides[current].classList.add('active');

  }, 3000);

});
