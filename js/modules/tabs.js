(function (window, document) {
  'use strict';

  window.MEJ = window.MEJ || {};

  var currentTab = 'inicio';

  function activateTab(tabName, options) {
    var opts = options || {};
    var target = tabName === 'profesionales' ? 'profesionales' : 'inicio';
    currentTab = target;

    // Actualizar botones de navegación
    document.querySelectorAll('.nav-tab').forEach(function (btn) {
      var isTarget = btn.getAttribute('data-tab-target') === target;
      btn.classList.toggle('is-active', isTarget);
      btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    // Actualizar paneles principales
    var inicioPanel = document.getElementById('panel-inicio');
    var proPanel = document.getElementById('panel-profesionales');

    if (inicioPanel && proPanel) {
      inicioPanel.classList.toggle('is-active', target === 'inicio');
      proPanel.classList.toggle('is-active', target === 'profesionales');
    }

    // Cerrar menú móvil si está abierto
    var mobileDrawer = document.getElementById('mobile-nav-drawer');
    var mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileDrawer && mobileBtn) {
      mobileDrawer.classList.remove('is-open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    }

    // Actualizar hash de URL sin romper anclas internas
    if (opts.updateHash !== false) {
      var desiredHash = target === 'profesionales' ? '#profesionales' : '#inicio';
      if (window.location.hash !== desiredHash) {
        try {
          history.replaceState(null, '', desiredHash);
        } catch (e) {
          window.location.hash = desiredHash;
        }
      }
    }

    if (opts.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Refrescar animaciones reveal visibles
    if (window.MEJ.Animations && window.MEJ.Animations.refresh) {
      window.MEJ.Animations.refresh();
    }
  }

  function initTabs() {
    // Listeners para cualquier botón con data-tab-target
    document.addEventListener('click', function (e) {
      var tabTrigger = e.target.closest('[data-tab-target]');
      if (tabTrigger) {
        var target = tabTrigger.getAttribute('data-tab-target');
        var filterCategory = tabTrigger.getAttribute('data-filter-category');
        var filterGroup = tabTrigger.getAttribute('data-filter-group');

        activateTab(target);

        if (target === 'profesionales' && window.MEJ.Directory) {
          if (filterGroup || filterCategory) {
            window.MEJ.Directory.applyExternalFilter({
              group: filterGroup || 'all',
              category: filterCategory || 'all'
            });
          }
        }
        return;
      }

      // Enlaces hacia secciones específicas de la pestaña Inicio
      var scrollTrigger = e.target.closest('[data-scroll-home]');
      if (scrollTrigger) {
        e.preventDefault();
        var sectionId = scrollTrigger.getAttribute('data-scroll-home');
        if (currentTab !== 'inicio') {
          activateTab('inicio', { scrollToTop: false });
        }
        setTimeout(function () {
          var el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      }
    });

    // Menú móvil
    var mobileBtn = document.getElementById('mobile-menu-btn');
    var mobileDrawer = document.getElementById('mobile-nav-drawer');
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', function () {
        var isOpen = mobileDrawer.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    // Sincronizar con hash inicial
    var initialHash = window.location.hash;
    if (initialHash === '#profesionales') {
      activateTab('profesionales', { updateHash: false, scrollToTop: false });
    } else if (initialHash === '#servicios' || initialHash === '#contacto' || initialHash === '#quienes-somos' || initialHash === '#objetivos') {
      activateTab('inicio', { updateHash: false, scrollToTop: false });
      setTimeout(function () {
        var el = document.querySelector(initialHash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }

    window.addEventListener('hashchange', function () {
      if (window.location.hash === '#profesionales') {
        activateTab('profesionales', { updateHash: false });
      } else if (window.location.hash === '#inicio') {
        activateTab('inicio', { updateHash: false });
      }
    });
  }

  window.MEJ.Tabs = {
    init: initTabs,
    activate: activateTab
  };
})(window, document);
