(function (window, document) {
  'use strict';

  window.MEJ = window.MEJ || {};

  var observer = null;

  function animateCounter(el) {
    if (el.getAttribute('data-counted') === 'true') return;
    el.setAttribute('data-counted', 'true');

    var target = Number(el.getAttribute('data-count-target')) || 0;
    var suffix = el.getAttribute('data-count-suffix') || '';
    var duration = 1000;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  function refreshReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      document.querySelectorAll('[data-count-target]').forEach(animateCounter);
      return;
    }

    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.querySelectorAll('[data-count-target]').forEach(animateCounter);
            if (entry.target.hasAttribute('data-count-target')) {
              animateCounter(entry.target);
            }
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
    }

    elements.forEach(function (el) {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });
  }

  function initAnimations() {
    var header = document.getElementById('site-header');
    window.addEventListener('scroll', function () {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      }
    }, { passive: true });

    refreshReveal();
  }

  window.MEJ.Animations = {
    init: initAnimations,
    refresh: refreshReveal
  };
})(window, document);
