/* Forocoches+ landing — interacciones mínimas, sin dependencias */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---- Toggle de tema: auto → light → dark → auto ---- */
  var toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') || 'auto';
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      // Si está en auto, el primer clic salta al tema CONTRARIO al del sistema.
      var next;
      if (current === 'auto') {
        next = prefersDark ? 'light' : 'dark';
      } else if (current === 'dark') {
        next = 'light';
      } else {
        next = 'dark';
      }
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('fc-theme', next); } catch (e) {}
    });
  }

  /* ---- Menú móvil ---- */
  var burger = document.getElementById('navBurger');
  var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav__mobile a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Conmutador de tema de Forocoches (clásico / nuevo) en el mockup ---- */
  var fcStage = document.getElementById('fcStage');
  var fcBtns = document.querySelectorAll('[data-fc-btn]');
  if (fcStage && fcBtns.length) {
    fcBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        fcStage.setAttribute('data-fc', btn.getAttribute('data-fc-btn'));
        fcBtns.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      });
    });
  }

  /* ---- Año del footer ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
