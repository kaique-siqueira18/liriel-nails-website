/* ===========================
   LIRIEL COSTA | Script Global
   =========================== */

// ─── NAVBAR SCROLL ───
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav?.classList.toggle('open');
  document.body.style.overflow = mobileNav?.classList.contains('open') ? 'hidden' : '';
});

// Close mobile nav on link click
document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    mobileNav?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ─── SCROLL REVEAL ───
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ─── ACTIVE NAV LINK ───
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ─── GALLERY LIGHTBOX (simple) ───
function initLightbox() {
  const galleryImgs = document.querySelectorAll('.gallery-img');
  if (!galleryImgs.length) return;

  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.style.cssText = `
    position:fixed; inset:0; z-index:10000;
    background:rgba(28,0,50,0.95);
    display:none; align-items:center; justify-content:center;
    cursor:pointer; padding:1.5rem;
  `;

  const img = document.createElement('img');
  img.style.cssText = `
    max-width:90vw; max-height:90vh;
    object-fit:contain; border-radius:12px;
    box-shadow:0 20px 60px rgba(0,0,0,0.5);
  `;

  const close = document.createElement('button');
  close.innerHTML = '&times;';
  close.style.cssText = `
    position:absolute; top:1.5rem; right:2rem;
    background:none; border:none; color:#fff;
    font-size:2.5rem; cursor:pointer; line-height:1;
    opacity:0.8; transition:opacity 0.2s;
  `;
  close.onmouseenter = () => close.style.opacity = '1';
  close.onmouseleave = () => close.style.opacity = '0.8';

  overlay.appendChild(img);
  overlay.appendChild(close);
  document.body.appendChild(overlay);

  galleryImgs.forEach(el => {
    el.style.cursor = 'zoom-in';
    el.addEventListener('click', () => {
      img.src = el.src;
      overlay.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    overlay.style.display = 'none';
    document.body.style.overflow = '';
    img.src = '';
  };

  overlay.addEventListener('click', e => { if (e.target === overlay || e.target === close) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
}

document.addEventListener('DOMContentLoaded', initLightbox);

// ─── SMOOTH COUNTER (stats section) ───
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + (el.dataset.suffix || '');
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

// ─── CONTACT FORM ───
const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('cf-name')?.value.trim();
  const phone = document.getElementById('cf-phone')?.value.trim();
  const msg = document.getElementById('cf-msg')?.value.trim();

  if (!name || !phone || !msg) return;

  const text = encodeURIComponent(`Olá Liriel! Me chamo *${name}*.\n📱 Contato: ${phone}\n\n${msg}`);
  window.open(`https://api.whatsapp.com/send?phone=5511911871937&text=${text}`, '_blank');

  // Reset
  contactForm.reset();
  showToast('Redirecionando para o WhatsApp... 💜');
});

function showToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:6rem; right:2rem; z-index:9998;
    background:var(--deep-purple); color:#fff;
    padding:0.9rem 1.4rem; border-radius:12px;
    font-size:0.88rem; font-weight:500;
    box-shadow:0 8px 30px rgba(60,9,108,0.35);
    animation: slideUp 0.4s ease;
  `;
  const style = document.createElement('style');
  style.textContent = `@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`;
  document.head.appendChild(style);
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
