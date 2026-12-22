(function (window, document) {
  'use strict';

  window.MEJ = window.MEJ || {};

  var toastTimer = null;

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitials(name) {
    var parts = String(name || 'MEJ').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderAvatar(pro, large) {
    var sizeClass = large ? 'pro-avatar pro-avatar--lg' : 'pro-avatar';
    if (pro.photo) {
      return '<div class="' + sizeClass + '"><img src="' + escapeHtml(pro.photo) + '" alt="' + escapeHtml(pro.name) + '"></div>';
    }
    return '<div class="' + sizeClass + '" aria-hidden="true">' + escapeHtml(getInitials(pro.name)) + '</div>';
  }

  function showToast(message) {
    var toast = document.getElementById('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3400);
  }

  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    modal.classList.add('is-open');
    document.body.classList.add('modal-open');
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.hidden = true;
    var anyOpen = document.querySelector('.modal-backdrop.is-open');
    if (!anyOpen) {
      document.body.classList.remove('modal-open');
    }
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.is-open').forEach(function (modal) {
      modal.classList.remove('is-open');
      modal.hidden = true;
    });
    document.body.classList.remove('modal-open');
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || 'Copiado al portapapeles');
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Copiado al portapapeles');
    } catch (e) {
      showToast('No se pudo copiar automáticamente.');
    }
    document.body.removeChild(area);
  }

  function buildWhatsAppUrl(message, customPhone) {
    var defaultPhone = '18137706121';
    var digits = String(customPhone || '').replace(/\D/g, '');
    if (digits.length === 10) {
      digits = '1' + digits;
    }
    var targetPhone = digits.length >= 10 ? digits : defaultPhone;
    return 'https://wa.me/' + targetPhone + '?text=' + encodeURIComponent(message);
  }

  function buildMailtoUrl(subject, body) {
    return 'mailto:mejmultiservicesinc@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  window.MEJ.UI = {
    escapeHtml: escapeHtml,
    getInitials: getInitials,
    renderAvatar: renderAvatar,
    showToast: showToast,
    openModal: openModal,
    closeModal: closeModal,
    closeAllModals: closeAllModals,
    copyText: copyText,
    buildWhatsAppUrl: buildWhatsAppUrl,
    buildMailtoUrl: buildMailtoUrl
  };
})(window, document);
