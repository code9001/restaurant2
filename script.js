// ===========================================================
// FOGÓN LIMEÑO — script.js
// ===========================================================

// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Header: sombra al hacer scroll
const header = document.querySelector('.site-header');
const onScroll = () => {
  if (window.scrollY > 8) {
    header.style.boxShadow = '0 4px 16px rgba(15,42,61,0.08)';
  } else {
    header.style.boxShadow = 'none';
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal suave de las secciones al entrar en viewport
const revealTargets = document.querySelectorAll('.ticket, .historia-inner, .ubicacion-inner');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  revealObserver.observe(el);
});

document.head.insertAdjacentHTML(
  'beforeend',
  '<style>.is-visible{opacity:1 !important; transform:translateY(0) !important;}</style>'
);

// Click en el botón flotante de WhatsApp: pequeño feedback visual
const wspFloat = document.getElementById('wsp-float');
if (wspFloat) {
  wspFloat.addEventListener('click', () => {
    wspFloat.style.animation = 'none';
    setTimeout(() => {
      wspFloat.style.animation = '';
    }, 300);
  });
}
