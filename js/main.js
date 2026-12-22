(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var MEJ = window.MEJ || {};

    // Año actual en footer
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    // Cierre global de modales (botón X, clic en backdrop y tecla Escape)
    document.addEventListener('click', function (e) {
      var closeTrigger = e.target.closest('[data-close-modal]');
      if (closeTrigger && MEJ.UI) {
        MEJ.UI.closeModal(closeTrigger.getAttribute('data-close-modal'));
        return;
      }

      if (e.target.classList && e.target.classList.contains('modal-backdrop') && MEJ.UI) {
        MEJ.UI.closeModal(e.target.id);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && MEJ.UI) {
        MEJ.UI.closeAllModals();
      }
    });

    // Inicializar módulos principales
    if (MEJ.Home) MEJ.Home.init();
    if (MEJ.Directory) MEJ.Directory.init();
    if (MEJ.QuoteForm) MEJ.QuoteForm.init();
    if (MEJ.Admin) MEJ.Admin.init();
    if (MEJ.Tabs) MEJ.Tabs.init();
    if (MEJ.Animations) MEJ.Animations.init();
  });
})(window, document);
