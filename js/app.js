/* ============================================================
   Microsite da pesquisa: tema claro/escuro persistente,
   animação de entrada das seções e crescimento das barras do
   gráfico SVG da Tabela 3 ao entrar na viewport.
   Identificadores em inglês, comentários em português
   ============================================================ */
(function () {
  'use strict';

  var THEME_KEY = 'tema-preferido';

  /* ---------- Tema ---------- */

  function getTheme() {
    try {
      return localStorage.getItem(THEME_KEY)
        || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    } catch (e) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* modo privado */ }
    updateToggleLabel(theme);
  }

  function updateToggleLabel(theme) {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.setAttribute('aria-label', theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
    btn.textContent = theme === 'dark' ? '☀' : '☾';
  }

  function initTheme() {
    updateToggleLabel(getTheme());
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        setTheme(getTheme() === 'dark' ? 'light' : 'dark');
      });
    }
  }

  /* ---------- Animações ao entrar na viewport ---------- */

  function initObservers() {
    var reveals = document.querySelectorAll('.reveal');
    var chart = document.getElementById('chart-tabela3');

    if (!('IntersectionObserver' in window)) {
      // Fallback sem observer: mostra tudo imediatamente
      reveals.forEach(function (el) { el.classList.add('visible'); });
      if (chart) chart.classList.add('in-view');
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { observer.observe(el); });

    if (chart) {
      var chartObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            chart.classList.add('in-view');
            chartObserver.unobserve(chart);
          }
        });
      }, { threshold: 0.3 });
      chartObserver.observe(chart);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initObservers();
  });
})();
