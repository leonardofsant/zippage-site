/* ================================================================
   ZipPage — main.js
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Footer year ── */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Hero video: fonte única escolhida via JS (evita baixar as 4 variantes) ── */
  const heroVideo  = document.getElementById('heroVideo');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroVideo) {
    if (prefersReducedMotion) {
      /* Não carrega nem toca o vídeo — o poster já cumpre o papel visual */
      heroVideo.remove();
    } else {
      const sourceEl    = heroVideo.querySelector('source');
      const isMobile    = window.matchMedia('(max-width: 720px)').matches;
      const supportsWebm = heroVideo.canPlayType('video/webm; codecs="vp9"') !== '';
      const base = isMobile ? 'hero-mobile' : 'hero-desktop';
      const ext  = supportsWebm ? 'webm' : 'mp4';

      /* Define UMA única fonte antes de qualquer load(), sem <source> concorrentes */
      sourceEl.setAttribute('src', `assets/video/${base}.${ext}`);
      sourceEl.setAttribute('type', ext === 'webm' ? 'video/webm' : 'video/mp4');

      heroVideo.addEventListener('canplay', () => {
        heroVideo.classList.add('is-ready');
      }, { once: true });

      if ('IntersectionObserver' in window) {
        const videoIO = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              heroVideo.play().catch(() => {});
            } else {
              heroVideo.pause();
            }
          });
        }, { threshold: 0.1 });
        videoIO.observe(heroVideo);
      } else {
        heroVideo.play().catch(() => {});
      }
      heroVideo.load();
    }
  }

  /* ── Nav scroll shadow ── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  /* ── Mobile menu ── */
  const menuBtn    = document.getElementById('menuBtn');
  const menuClose  = document.getElementById('menuClose');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobLinks   = document.querySelectorAll('.mob-link');

  function openMenu() {
    mobileMenu.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    menuClose.focus();
  }
  function closeMenu() {
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuBtn.focus();
  }

  if (menuBtn)   menuBtn.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  mobLinks.forEach(l => l.addEventListener('click', closeMenu));

  /* Close mobile menu on Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ── FAQ accordion — com scrollHeight dinâmico (lê antes de escrever no DOM, evita forced reflow) ── */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');
      const targetHeight = isOpen ? null : answer.scrollHeight + 'px'; // leitura ANTES de qualquer escrita

      /* Fecha todos */
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        i.querySelector('.faq-a').style.maxHeight = null;
      });

      /* Abre o clicado, se estava fechado */
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = targetHeight;
      }
    });
  });

});
