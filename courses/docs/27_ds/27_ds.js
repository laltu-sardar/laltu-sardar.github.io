/* ============================================================
   DSC 314 Data Structures — JS Enhancements
   File: docs/27_ds/27_ds.js
   ============================================================ */

(function () {
  'use strict';

  /* ── Scroll-spy: highlight active nav link ── */
  const sections = document.querySelectorAll('.row[id]');
  const navLinks = document.querySelectorAll('.myNav ul li a[href^="#"]');

  function onScroll() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 80) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('nav-active', current !== '' && a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Animate table rows on scroll ── */
  if ('IntersectionObserver' in window) {
    const rows = document.querySelectorAll('.table tbody tr');
    const rowObs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (i * 0.03) + 's';
          entry.target.classList.add('row-visible');
          rowObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    rows.forEach(row => {
      row.style.opacity = '0';
      row.style.transform = 'translateX(-10px)';
      row.style.transition = 'opacity 0.35s ease, transform 0.35s ease, background 0.12s';
      rowObs.observe(row);
    });

    /* ── Section headings fade-in ── */
    const headings = document.querySelectorAll('h2, h3, h4');
    const hObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          hObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    headings.forEach(h => {
      h.style.opacity = '0';
      h.style.transform = 'translateY(12px)';
      h.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      hObs.observe(h);
    });
  }

  /* ── Helper styles ── */
  const styleTag = document.createElement('style');
  styleTag.textContent = `
    .row-visible { opacity: 1 !important; transform: none !important; }
    .myNav ul li a.nav-active { background: var(--grad-gold) !important; color: var(--navy) !important; border-color: transparent !important; }
  `;
  document.head.appendChild(styleTag);

  /* ── Smooth back-to-top ── */
  const topBtn = document.querySelector('.js-back-to-top');
  if (topBtn) {
    topBtn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    const toggleTop = function () {
      const show = window.scrollY > 300;
      topBtn.style.opacity = show ? '1' : '0';
      topBtn.style.pointerEvents = show ? 'auto' : 'none';
    };
    topBtn.style.transition = 'opacity 0.3s, background 0.2s';
    window.addEventListener('scroll', toggleTop, { passive: true });
    toggleTop();
  }

})();
