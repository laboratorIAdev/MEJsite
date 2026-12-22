(function (window, document) {
  'use strict';

  window.MEJ = window.MEJ || {};

  var state = {
    group: 'oficios',
    category: 'all',
    search: '',
    language: 'all',
    sort: 'featured'
  };

  function getFilteredList() {
    var pros = window.MEJ.DATA.getProfessionals();
    var q = state.search.trim().toLowerCase();

    var filtered = pros.filter(function (pro) {
      // La sección "Servicios corporativos MEJ" fue retirada de la segunda pestaña
      if (pro.group === 'corporativo') return false;
      if (state.category !== 'all' && pro.category !== state.category) return false;
      if (state.language !== 'all' && pro.languages !== state.language) return false;

      if (q) {
        var haystack = [
          pro.name,
          pro.businessName,
          pro.specialty,
          pro.category,
          pro.role,
          pro.zone,
          pro.shortDescription,
          pro.bio,
          pro.mejServices,
          (pro.skills || []).join(' '),
          (pro.servicesOffered || []).join(' ')
        ].join(' ').toLowerCase();

        if (haystack.indexOf(q) === -1) return false;
      }

      return true;
    });

    filtered.sort(function (a, b) {
      if (state.sort === 'experience') {
        return (b.experienceYears || 0) - (a.experienceYears || 0);
      }
      if (state.sort === 'name') {
        return a.name.localeCompare(b.name, 'es');
      }
      // featured first, then corporate/experience
      if (Boolean(b.featured) !== Boolean(a.featured)) {
        return b.featured ? 1 : -1;
      }
      return (b.experienceYears || 0) - (a.experienceYears || 0);
    });

    return filtered;
  }

  function renderCategoryChips() {
    var container = document.getElementById('category-chips');
    if (!container) return;

    var UI = window.MEJ.UI;
    var categories = window.MEJ.DATA.getCategories();
    var visibleCategories = categories.filter(function (cat) {
      return cat.group !== 'corporativo';
    });

    var html =
      '<button type="button" class="category-chip' + (state.category === 'all' ? ' is-active' : '') + '" data-category="all">' +
      'Todas las especialidades</button>';

    html += visibleCategories
      .map(function (cat) {
        var isActive = state.category === cat.name;
        var typeClass = cat.group === 'corporativo' ? 'category-chip--corporate' : 'category-chip--trade';
        return (
          '<button type="button" class="category-chip ' + typeClass + (isActive ? ' is-active' : '') + '" data-category="' + UI.escapeHtml(cat.name) + '">' +
          (cat.group === 'corporativo' ? '<span class="diamond" aria-hidden="true"></span>' : '') +
          UI.escapeHtml(cat.name) +
          '</button>'
        );
      })
      .join('');

    container.innerHTML = html;
  }

  function renderCard(pro) {
    var UI = window.MEJ.UI;
    var specialtyLabel = pro.specialty || pro.category || 'Especialidad';
    var isVerified = pro.verified !== false;
    var clientYear = pro.clientSince ? String(pro.clientSince).trim() : '';
    var businessName = pro.businessName ? String(pro.businessName).trim() : '';
    var locationText = pro.zone ? String(pro.zone).trim() : '';
    var hasMejServices = Boolean(pro.mejServices && String(pro.mejServices).trim());
    var mejServicesText = hasMejServices ? pro.mejServices : 'Pendiente por asignar';

    var verifiedIcon =
      '<svg class="pro-verified-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M12 2l2.39 1.94 3.06-.34 1.15 2.86 2.86 1.15-.34 3.06L23 13l-1.88 2.33.34 3.06-2.86 1.15-1.15 2.86-3.06-.34L12 22l-2.39-1.94-3.06.34-1.15-2.86-2.86-1.15.34-3.06L1 13l1.88-2.33-.34-3.06 2.86-1.15 1.15-2.86 3.06.34L12 2zm-1.15 13.7l5.3-5.3-1.4-1.4-3.9 3.88-1.95-1.94-1.4 1.4 3.35 3.36z"/>' +
      '</svg>';

    var locationIcon =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
        '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>' +
        '<circle cx="12" cy="10" r="3"/>' +
      '</svg>';

    return (
      '<article class="pro-card pro-card--trade">' +
        '<div class="pro-card-content">' +
          '<div class="pro-card-header-meta">' +
            '<span class="pro-card-specialty">' + UI.escapeHtml(specialtyLabel) + '</span>' +
            '<span class="pro-card-client-badge' + (isVerified ? ' is-verified' : '') + '">' +
              '<span>Cliente MEJ</span>' +
              (isVerified ? verifiedIcon : '') +
              (clientYear ? '<span class="pro-card-client-year">' + UI.escapeHtml(clientYear) + '</span>' : '') +
            '</span>' +
          '</div>' +

          '<div class="pro-card-top">' +
            UI.renderAvatar(pro, false) +
            '<div style="min-width: 0;">' +
              '<h3 class="pro-card-name">' + UI.escapeHtml(pro.name) + '</h3>' +
              (businessName
                ? '<p class="pro-card-business">' + UI.escapeHtml(businessName) + '</p>'
                : '') +
              (locationText
                ? '<p class="pro-card-location">' + locationIcon + '<span>' + UI.escapeHtml(locationText) + '</span></p>'
                : '') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="pro-card-footer">' +
          '<div class="pro-card-mej-services">' +
            '<span class="pro-card-mej-label">Servicios adquiridos con MEJ</span>' +
            '<span class="pro-card-mej-text' + (hasMejServices ? '' : ' pro-card-mej-text--empty') + '">' +
              UI.escapeHtml(mejServicesText) +
            '</span>' +
          '</div>' +

          '<div class="pro-card-actions pro-card-actions--single">' +
            '<button type="button" class="btn btn--primary btn--sm" data-view-profile="' + UI.escapeHtml(pro.id) + '">Ver perfil</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderDirectory() {
    renderCategoryChips();

    var resultsContainer = document.getElementById('directory-results');
    var countEl = document.getElementById('directory-results-count');
    if (!resultsContainer || !countEl) return;

    var list = getFilteredList();
    countEl.textContent = list.length === 1
      ? '1 servicio recomendado encontrado'
      : list.length + ' servicios recomendados encontrados';

    if (!list.length) {
      resultsContainer.innerHTML =
        '<div class="empty-state" style="margin-top: 1.5rem;">' +
          '<h3>No encontramos servicios con ese criterio</h3>' +
          '<p style="margin-top: 0.5rem;">Prueba limpiar los filtros o buscar otra especialidad.</p>' +
          '<button type="button" class="btn btn--primary btn--sm" style="margin-top: 1rem;" id="empty-reset-btn">Mostrar todos</button>' +
        '</div>';
      return;
    }

    resultsContainer.innerHTML =
      '<div class="directory-section-block">' +
        '<div class="professionals-grid">' + list.map(renderCard).join('') + '</div>' +
      '</div>';
  }

  function resetFilters() {
    state.group = 'oficios';
    state.category = 'all';
    state.search = '';
    state.language = 'all';
    state.sort = 'featured';

    var searchEl = document.getElementById('pro-search');
    var langEl = document.getElementById('pro-lang-filter');
    var sortEl = document.getElementById('pro-sort');

    if (searchEl) searchEl.value = '';
    if (langEl) langEl.value = 'all';
    if (sortEl) sortEl.value = 'featured';

    renderDirectory();
  }

  function applyExternalFilter(opts) {
    state.group = 'oficios';
    if (opts && opts.group === 'corporativo') {
      state.category = 'all';
    } else {
      state.category = (opts && opts.category) || 'all';
    }
    renderDirectory();
  }

  function initDirectory() {
    renderDirectory();

    var categoryChips = document.getElementById('category-chips');
    var searchEl = document.getElementById('pro-search');
    var langEl = document.getElementById('pro-lang-filter');
    var sortEl = document.getElementById('pro-sort');
    var resetBtn = document.getElementById('reset-filters-btn');
    var resultsEl = document.getElementById('directory-results');

    if (categoryChips) {
      categoryChips.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-category]');
        if (!chip) return;
        state.category = chip.getAttribute('data-category');
        renderDirectory();
      });
    }

    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.search = searchEl.value;
        renderDirectory();
      });
    }

    if (langEl) {
      langEl.addEventListener('change', function () {
        state.language = langEl.value;
        renderDirectory();
      });
    }

    if (sortEl) {
      sortEl.addEventListener('change', function () {
        state.sort = sortEl.value;
        renderDirectory();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', resetFilters);
    }

    if (resultsEl) {
      resultsEl.addEventListener('click', function (e) {
        var profileBtn = e.target.closest('[data-view-profile]');
        if (profileBtn) {
          var id = profileBtn.getAttribute('data-view-profile');
          if (window.MEJ.ProfileModal) window.MEJ.ProfileModal.open(id);
          return;
        }

        var quoteBtn = e.target.closest('[data-request-quote]');
        if (quoteBtn) {
          var qId = quoteBtn.getAttribute('data-request-quote');
          if (window.MEJ.QuoteForm) window.MEJ.QuoteForm.open(qId);
          return;
        }

        var emptyReset = e.target.closest('#empty-reset-btn');
        if (emptyReset) {
          resetFilters();
        }
      });
    }
  }

  window.MEJ.Directory = {
    init: initDirectory,
    refresh: renderDirectory,
    applyExternalFilter: applyExternalFilter,
    resetFilters: resetFilters
  };
})(window, document);
