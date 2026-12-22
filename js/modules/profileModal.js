(function (window, document) {
  'use strict';

  window.MEJ = window.MEJ || {};

  function calculateClientDuration(yearStr) {
    var yearNum = parseInt(String(yearStr || '').trim(), 10);
    if (!yearNum || yearNum < 1990) return '';
    var currentYear = new Date().getFullYear();
    var diff = currentYear - yearNum;
    if (diff < 0) return '';
    if (diff === 0) return 'Menos de 1 año como cliente MEJ';
    if (diff === 1) return '1 año de relación comercial';
    return diff + ' años de relación comercial';
  }

  function openProfile(proId) {
    var pros = window.MEJ.DATA.getProfessionals();
    var pro = pros.find(function (p) { return p.id === proId; });
    if (!pro) return;

    var UI = window.MEJ.UI;
    var titleEl = document.getElementById('profile-modal-title');
    var bodyEl = document.getElementById('profile-modal-body');
    if (!bodyEl) return;

    if (titleEl) titleEl.textContent = pro.name;

    var isVerified = pro.verified !== false;
    var specialtyLabel = pro.specialty || pro.category || '';
    var clientYear = pro.clientSince ? String(pro.clientSince).trim() : '';
    var durationLabel = calculateClientDuration(clientYear);
    var businessName = pro.businessName ? String(pro.businessName).trim() : '';
    var descriptionText = pro.bio || pro.shortDescription || '';
    var highlights = (pro.experienceHighlights && pro.experienceHighlights.length)
      ? pro.experienceHighlights
      : [];
    var skillsList = (pro.skills && pro.skills.length) ? pro.skills : [];
    var servicesOffered = (pro.servicesOffered && pro.servicesOffered.length) ? pro.servicesOffered : [];
    var mejServicesText = pro.mejServices ? String(pro.mejServices).trim() : '';

    var verifiedIcon =
      '<svg class="pro-verified-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M12 2l2.39 1.94 3.06-.34 1.15 2.86 2.86 1.15-.34 3.06L23 13l-1.88 2.33.34 3.06-2.86 1.15-1.15 2.86-3.06-.34L12 22l-2.39-1.94-3.06.34-1.15-2.86-2.86-1.15.34-3.06L1 13l1.88-2.33-.34-3.06 2.86-1.15 1.15-2.86 3.06.34L12 2zm-1.15 13.7l5.3-5.3-1.4-1.4-3.9 3.88-1.95-1.94-1.4 1.4 3.35 3.36z"/>' +
      '</svg>';

    var locationIcon =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="width:14px;height:14px;color:var(--brand-gold-dark);flex-shrink:0;">' +
        '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>' +
        '<circle cx="12" cy="10" r="3"/>' +
      '</svg>';

    var directWaText =
      'Hola, vi el perfil de ' + pro.name +
      (businessName ? ' (' + businessName + ')' : '') +
      ' en la Red de Clientes MEJ (' + specialtyLabel + ' · ID: ' + pro.id + ') y me gustaría solicitar una cotización.';

    var waHref = UI.buildWhatsAppUrl(directWaText, pro.whatsapp);

    // 1. Fotografía y nombre  2. Nombre comercial  3. Especialidad  4. Ubicación
    // 5. Insignia Cliente MEJ verificado  6. Año desde el que es cliente  7. Tiempo calculado
    var metaItems = '';
    if (clientYear) {
      metaItems +=
        '<div class="profile-meta-item">' +
          '<span class="profile-meta-label">Cliente MEJ desde</span>' +
          '<span class="profile-meta-value">' + UI.escapeHtml(clientYear) + '</span>' +
        '</div>';
    }
    if (durationLabel) {
      metaItems +=
        '<div class="profile-meta-item">' +
          '<span class="profile-meta-label">Relación comercial con MEJ</span>' +
          '<span class="profile-meta-value">' + UI.escapeHtml(durationLabel) + '</span>' +
        '</div>';
    }

    var experienceBlock = (pro.experienceYears || highlights.length)
      ? '<div class="profile-section">' +
          '<h4>Experiencia laboral y trayectoria</h4>' +
          (pro.experienceYears
            ? '<p class="form-hint" style="margin-bottom: 0.55rem; font-weight: 600; color: var(--text-heading);">' +
                UI.escapeHtml(pro.experienceYears) + ' años de experiencia' +
                (pro.languages ? ' · Idioma: ' + UI.escapeHtml(pro.languages) : '') +
                (pro.responseTime ? ' · Respuesta: ' + UI.escapeHtml(pro.responseTime) : '') +
              '</p>'
            : '') +
          (highlights.length
            ? '<ul class="profile-experience-list">' +
                highlights.map(function (item) {
                  return '<li><span class="diamond" aria-hidden="true"></span><span>' + UI.escapeHtml(item) + '</span></li>';
                }).join('') +
              '</ul>'
            : '') +
        '</div>'
      : '';

    var skillsBlock = skillsList.length
      ? '<div class="profile-section">' +
          '<h4>Conocimientos y habilidades</h4>' +
          '<div class="pro-skills">' +
            skillsList.map(function (skill) {
              return '<span class="skill-tag">' + UI.escapeHtml(skill) + '</span>';
            }).join('') +
          '</div>' +
        '</div>'
      : '';

    var servicesOfferedBlock = servicesOffered.length
      ? '<div class="profile-section">' +
          '<h4>Servicios que ofrece</h4>' +
          '<ul class="profile-experience-list">' +
            servicesOffered.map(function (srv) {
              return '<li><span class="diamond" aria-hidden="true"></span><span>' + UI.escapeHtml(srv) + '</span></li>';
            }).join('') +
          '</ul>' +
        '</div>'
      : '';

    var workApproachBlock = pro.workApproach
      ? '<div class="profile-section">' +
          '<h4>Cómo desarrolla sus trabajos</h4>' +
          '<p>' + UI.escapeHtml(pro.workApproach) + '</p>' +
        '</div>'
      : '';

    var mejServicesBlock =
      '<div class="profile-section">' +
        '<h4>Servicios contratados con MEJ Multiservices Inc.</h4>' +
        '<div class="pro-card-mej-services">' +
          '<span class="pro-card-mej-text' + (mejServicesText ? '' : ' pro-card-mej-text--empty') + '">' +
            UI.escapeHtml(mejServicesText || 'Pendiente por asignar') +
          '</span>' +
        '</div>' +
      '</div>';

    var contactInfoBlock = pro.contactInfo
      ? '<div class="profile-section">' +
          '<h4>Información adicional de contacto</h4>' +
          '<p>' + UI.escapeHtml(pro.contactInfo) + '</p>' +
        '</div>'
      : '';

    bodyEl.innerHTML =
      '<div class="profile-modal-hero">' +
        UI.renderAvatar(pro, true) +
        '<div style="flex: 1; min-width: 220px;">' +
          '<div class="pro-card-badges">' +
            '<span class="badge badge--category">' + UI.escapeHtml(specialtyLabel) + '</span>' +
            (isVerified
              ? '<span class="badge badge--verified">' + verifiedIcon + '<span>Cliente MEJ verificado</span></span>'
              : '<span class="badge badge--trade">Cliente MEJ</span>') +
          '</div>' +
          '<h3 style="font-size: 1.55rem;">' + UI.escapeHtml(pro.name) + '</h3>' +
          (businessName
            ? '<p style="font-weight: 700; color: var(--brand-teal); font-size: 1.02rem; margin-top: 0.15rem;">' + UI.escapeHtml(businessName) + '</p>'
            : '') +
          (pro.role
            ? '<p style="font-weight: 600; color: var(--text-heading); font-size: 0.92rem; margin-top: 0.12rem;">' + UI.escapeHtml(pro.role) + '</p>'
            : '') +
          (pro.zone
            ? '<p class="pro-card-location" style="margin-top: 0.4rem;">' + locationIcon + '<span>' + UI.escapeHtml(pro.zone) + '</span></p>'
            : '') +
        '</div>' +
      '</div>' +

      (metaItems ? '<div class="profile-meta-grid">' + metaItems + '</div>' : '') +

      (descriptionText
        ? '<div class="profile-section">' +
            '<h4>Descripción profesional</h4>' +
            '<p>' + UI.escapeHtml(descriptionText) + '</p>' +
          '</div>'
        : '') +

      experienceBlock +
      skillsBlock +
      servicesOfferedBlock +
      workApproachBlock +
      mejServicesBlock +
      contactInfoBlock +

      '<div class="service-detail-actions">' +
        '<a class="btn btn--whatsapp profile-whatsapp-cta" href="' + waHref + '" target="_blank" rel="noopener noreferrer">' +
          'COTIZACIÓN POR WHATSAPP' +
        '</a>' +
        '<button type="button" class="btn btn--outline btn--sm" id="profile-quote-btn" style="width: 100%;" data-pro-id="' + UI.escapeHtml(pro.id) + '">' +
          'O solicitar cotización por formulario' +
        '</button>' +
      '</div>';

    var quoteBtn = document.getElementById('profile-quote-btn');
    if (quoteBtn) {
      quoteBtn.addEventListener('click', function () {
        UI.closeModal('profile-modal');
        if (window.MEJ.QuoteForm) {
          window.MEJ.QuoteForm.open(pro.id);
        }
      });
    }

    UI.openModal('profile-modal');
  }

  window.MEJ.ProfileModal = {
    open: openProfile
  };
})(window, document);
