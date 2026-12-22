(function (window, document) {
  'use strict';

  window.MEJ = window.MEJ || {};

  var QUOTES_HISTORY_KEY = 'mej_quote_requests_v1';
  var selectedPro = null;

  function openQuoteModal(proId) {
    var pros = window.MEJ.DATA.getProfessionals();
    selectedPro = pros.find(function (p) { return p.id === proId; });
    if (!selectedPro) return;

    var UI = window.MEJ.UI;
    var groupInfo = window.MEJ.DATA.GROUPS[selectedPro.group] || window.MEJ.DATA.GROUPS.oficios;

    var bannerEl = document.getElementById('quote-selected-pro');
    var hiddenIdEl = document.getElementById('quote-pro-id');
    var titleEl = document.getElementById('quote-modal-title');
    var resultPanel = document.getElementById('quote-result-panel');
    var form = document.getElementById('quote-request-form');

    if (hiddenIdEl) hiddenIdEl.value = selectedPro.id;
    if (titleEl) titleEl.textContent = 'Cotizar con ' + selectedPro.name;

    if (bannerEl) {
      bannerEl.innerHTML =
        UI.renderAvatar(selectedPro, false) +
        '<div>' +
          '<span class="eyebrow" style="color: var(--brand-gold-light); font-size: 0.7rem;">' +
            UI.escapeHtml(groupInfo.label) + ' · ' + UI.escapeHtml(selectedPro.category) +
          '</span>' +
          '<div style="margin-top: 0.15rem;"><strong>' + UI.escapeHtml(selectedPro.name) + '</strong>' +
            (selectedPro.businessName ? ' <span style="font-size: 0.85rem; color: var(--brand-gold-light);">— ' + UI.escapeHtml(selectedPro.businessName) + '</span>' : '') +
          '</div>' +
          '<div style="font-size: 0.84rem; color: var(--text-on-dark-muted);">' +
            UI.escapeHtml(selectedPro.role) + ' (Ref: ' + UI.escapeHtml(selectedPro.id) + ')' +
          '</div>' +
        '</div>';
    }

    if (form) {
      form.querySelectorAll('.form-field').forEach(function (f) { f.classList.remove('has-error'); });
    }
    if (resultPanel) {
      resultPanel.hidden = true;
      resultPanel.innerHTML = '';
    }

    UI.openModal('quote-modal');
  }

  function validateQuoteForm() {
    var valid = true;
    var requiredIds = ['quote-client-name', 'quote-client-phone', 'quote-client-email', 'quote-details'];

    requiredIds.forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;
      var wrap = input.closest('.form-field');
      var val = input.value.trim();
      var ok = val.length > 0;

      if (id === 'quote-client-email') {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      } else if (id === 'quote-client-phone') {
        ok = val.replace(/\D/g, '').length >= 7;
      }

      if (wrap) wrap.classList.toggle('has-error', !ok);
      if (!ok) valid = false;
    });

    return valid;
  }

  function saveQuoteHistory(ticket) {
    try {
      var raw = window.localStorage.getItem(QUOTES_HISTORY_KEY);
      var list = raw ? JSON.parse(raw) : [];
      list.unshift(ticket);
      window.localStorage.setItem(QUOTES_HISTORY_KEY, JSON.stringify(list.slice(0, 20)));
    } catch (e) {
      // Ignorar si almacenamiento no disponible
    }
  }

  function initQuoteForm() {
    var form = document.getElementById('quote-request-form');
    var resultPanel = document.getElementById('quote-result-panel');
    var UI = window.MEJ.UI;

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!selectedPro) return;
      if (!validateQuoteForm()) {
        UI.showToast('Por favor completa los campos requeridos para tu cotización.');
        return;
      }

      var clientName = document.getElementById('quote-client-name').value.trim();
      var clientPhone = document.getElementById('quote-client-phone').value.trim();
      var clientEmail = document.getElementById('quote-client-email').value.trim();
      var urgency = document.getElementById('quote-urgency').value;
      var location = document.getElementById('quote-location').value.trim() || 'No especificada';
      var details = document.getElementById('quote-details').value.trim();

      var ticketId = 'COT-' + String(Date.now()).slice(-6);
      var groupInfo = window.MEJ.DATA.GROUPS[selectedPro.group] || window.MEJ.DATA.GROUPS.oficios;

      var summaryText =
        'SOLICITUD DE COTIZACIÓN — MEJ MULTISERVICES INC\n' +
        'Ticket: ' + ticketId + '\n' +
        '----------------------------------------\n' +
        'PROFESIONAL SELECCIONADO:\n' +
        '• Nombre: ' + selectedPro.name + ' (ID: ' + selectedPro.id + ')\n' +
        (selectedPro.businessName ? '• Empresa / Nombre comercial: ' + selectedPro.businessName + '\n' : '') +
        '• Segmento: ' + groupInfo.label + '\n' +
        '• Categoría: ' + selectedPro.category + '\n' +
        '• Especialidad: ' + selectedPro.role + '\n' +
        '----------------------------------------\n' +
        'DATOS DEL CLIENTE:\n' +
        '• Nombre: ' + clientName + '\n' +
        '• Teléfono: ' + clientPhone + '\n' +
        '• Correo: ' + clientEmail + '\n' +
        '• Ciudad / Zona: ' + location + '\n' +
        '• Prioridad: ' + urgency + '\n' +
        '• Detalle solicitado: ' + details;

      saveQuoteHistory({
        ticketId: ticketId,
        date: new Date().toISOString(),
        proId: selectedPro.id,
        proName: selectedPro.name,
        category: selectedPro.category,
        clientName: clientName
      });

      var waUrl = UI.buildWhatsAppUrl(summaryText);
      var mailUrl = UI.buildMailtoUrl(
        'Cotización ' + ticketId + ' — ' + selectedPro.name + ' (' + selectedPro.category + ')',
        summaryText
      );

      if (resultPanel) {
        resultPanel.hidden = false;
        resultPanel.innerHTML =
          '<p style="font-weight: 700; color: var(--status-success);">Solicitud ' + UI.escapeHtml(ticketId) + ' generada para ' + UI.escapeHtml(selectedPro.name) + '</p>' +
          '<p class="form-hint" style="margin-top: 0.25rem;">El profesional y su especialidad quedaron identificados automáticamente. Elige cómo deseas enviarla:</p>' +
          '<div class="quote-result-actions">' +
            '<a class="btn btn--whatsapp btn--sm" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">Enviar por WhatsApp</a>' +
            '<a class="btn btn--primary btn--sm" href="' + mailUrl + '">Enviar por Correo</a>' +
            '<button type="button" class="btn btn--outline btn--sm" id="copy-quote-summary-btn">Copiar resumen</button>' +
          '</div>';

        var copyBtn = document.getElementById('copy-quote-summary-btn');
        if (copyBtn) {
          copyBtn.addEventListener('click', function () {
            UI.copyText(summaryText, 'Resumen de cotización copiado.');
          });
        }
      }

      UI.showToast('Cotización preparada para ' + selectedPro.name + '.');
    });
  }

  window.MEJ.QuoteForm = {
    init: initQuoteForm,
    open: openQuoteModal
  };
})(window, document);
