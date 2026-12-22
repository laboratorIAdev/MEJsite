(function (window, document) {
  'use strict';

  window.MEJ = window.MEJ || {};

  var activeServiceId = 'impuestos';
  var reelIndex = 0;
  var reelPlaying = true;
  var reelTimer = null;

  function renderServices() {
    var listEl = document.getElementById('services-list');
    var detailEl = document.getElementById('service-detail-card');
    var services = window.MEJ.SERVICES || [];
    var UI = window.MEJ.UI;
    if (!listEl || !detailEl || !services.length) return;

    listEl.innerHTML = services
      .map(function (srv) {
        var isActive = srv.id === activeServiceId;
        return (
          '<button type="button" class="service-row-btn' + (isActive ? ' is-active' : '') + '" ' +
          'role="tab" aria-selected="' + (isActive ? 'true' : 'false') + '" data-service-id="' + UI.escapeHtml(srv.id) + '">' +
            '<span class="service-row-main">' +
              '<span class="diamond" aria-hidden="true"></span>' +
              '<span>' +
                '<span class="service-row-title">' + UI.escapeHtml(srv.title) + '</span>' +
                '<span class="service-row-sub">' + UI.escapeHtml(srv.subtitle) + '</span>' +
              '</span>' +
            '</span>' +
            '<span aria-hidden="true" style="font-size: 1.1rem; opacity: 0.75;">→</span>' +
          '</button>'
        );
      })
      .join('');

    var active = services.find(function (s) { return s.id === activeServiceId; }) || services[0];

    detailEl.innerHTML =
      '<span class="eyebrow"><span class="diamond" aria-hidden="true"></span> ' + UI.escapeHtml(active.eyebrow) + '</span>' +
      '<h3 class="service-detail-title">' + UI.escapeHtml(active.title) + '</h3>' +
      '<p class="form-hint" style="font-size: 0.95rem; margin-top: 0.2rem;">' + UI.escapeHtml(active.subtitle) + '</p>' +
      '<div class="editorial-divider"><span class="diamond" aria-hidden="true"></span></div>' +
      '<p>' + UI.escapeHtml(active.description) + '</p>' +
      '<ul class="service-checklist">' +
        active.highlights.map(function (item) {
          return '<li><span class="diamond" aria-hidden="true"></span><span>' + UI.escapeHtml(item) + '</span></li>';
        }).join('') +
      '</ul>' +
      '<div class="service-detail-actions">' +
        '<button type="button" class="btn btn--primary" id="srv-request-btn" data-contact-option="' + UI.escapeHtml(active.contactOption) + '">Solicitar asesoría</button>' +
        '<button type="button" class="btn btn--outline" data-tab-target="profesionales" data-filter-group="corporativo" data-filter-category="' + UI.escapeHtml(active.directoryCategory) + '">Ver especialistas en esta área</button>' +
      '</div>';
  }

  function initServicesExplorer() {
    renderServices();

    var listEl = document.getElementById('services-list');
    var detailEl = document.getElementById('service-detail-card');

    if (listEl) {
      listEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-service-id]');
        if (!btn) return;
        activeServiceId = btn.getAttribute('data-service-id');
        renderServices();
      });
    }

    if (detailEl) {
      detailEl.addEventListener('click', function (e) {
        var reqBtn = e.target.closest('#srv-request-btn');
        if (!reqBtn) return;
        var opt = reqBtn.getAttribute('data-contact-option');
        var selectEl = document.getElementById('contact-service');
        if (selectEl && opt) {
          selectEl.value = opt;
        }
        var contactSec = document.getElementById('contacto');
        if (contactSec) {
          contactSec.scrollIntoView({ behavior: 'smooth' });
        }
        var nameInput = document.getElementById('contact-name');
        if (nameInput) {
          setTimeout(function () { nameInput.focus(); }, 450);
        }
      });
    }
  }

  function setReelSlide(index) {
    var slides = document.querySelectorAll('.reel-slide');
    var chapterBtns = document.querySelectorAll('.reel-chapter-btn[data-reel-index]');
    var thumbs = document.querySelectorAll('.media-thumb[data-reel-index]');
    if (!slides.length) return;

    reelIndex = ((index % slides.length) + slides.length) % slides.length;

    slides.forEach(function (slide, idx) {
      slide.classList.toggle('is-active', idx === reelIndex);
    });
    chapterBtns.forEach(function (btn) {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-reel-index')) === reelIndex);
    });
    thumbs.forEach(function (thumb) {
      thumb.classList.toggle('is-active', Number(thumb.getAttribute('data-reel-index')) === reelIndex);
    });
  }

  function startReelAutoplay() {
    stopReelAutoplay();
    if (!reelPlaying) return;
    reelTimer = setInterval(function () {
      setReelSlide(reelIndex + 1);
    }, 5200);
  }

  function stopReelAutoplay() {
    if (reelTimer) {
      clearInterval(reelTimer);
      reelTimer = null;
    }
  }

  function initMediaShowcase() {
    var stage = document.getElementById('video-stage');
    var video = document.getElementById('corporate-video');
    var controls = document.getElementById('reel-controls');
    var toggleBtn = document.getElementById('reel-toggle-btn');

    // Si existe un video MP4 local real en assets/videos/corporate-overview.mp4, cambiar automáticamente a modo video
    if (video && stage) {
      video.addEventListener('loadeddata', function () {
        stage.classList.remove('is-reel-mode');
        if (controls) controls.style.display = 'none';
        stopReelAutoplay();
      });
      video.addEventListener('error', function () {
        stage.classList.add('is-reel-mode');
      });
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-reel-index]');
      if (!trigger) return;
      var idx = Number(trigger.getAttribute('data-reel-index'));
      setReelSlide(idx);
      if (reelPlaying) startReelAutoplay();
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        reelPlaying = !reelPlaying;
        toggleBtn.textContent = reelPlaying ? 'Pausar reel' : 'Reproducir reel';
        toggleBtn.setAttribute('aria-pressed', reelPlaying ? 'true' : 'false');
        if (reelPlaying) {
          startReelAutoplay();
        } else {
          stopReelAutoplay();
        }
      });
    }

    startReelAutoplay();
  }

  function validateContactForm(form) {
    var valid = true;
    var fields = ['contact-name', 'contact-phone', 'contact-email', 'contact-message'];

    fields.forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;
      var fieldWrap = input.closest('.form-field');
      var val = input.value.trim();
      var isFieldValid = val.length > 0;

      if (id === 'contact-email') {
        isFieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      } else if (id === 'contact-phone') {
        isFieldValid = val.replace(/\D/g, '').length >= 7;
      }

      if (fieldWrap) {
        fieldWrap.classList.toggle('has-error', !isFieldValid);
      }
      if (!isFieldValid) valid = false;
    });

    return valid;
  }

  function buildContactPayload() {
    var name = document.getElementById('contact-name').value.trim();
    var phone = document.getElementById('contact-phone').value.trim();
    var email = document.getElementById('contact-email').value.trim();
    var service = document.getElementById('contact-service').value;
    var message = document.getElementById('contact-message').value.trim();

    return {
      name: name,
      phone: phone,
      email: email,
      service: service,
      message: message,
      text:
        'Hola MEJ MULTISERVICES INC (María Jiménez),\n' +
        'Mi nombre es: ' + name + '\n' +
        'Teléfono: ' + phone + '\n' +
        'Correo: ' + email + '\n' +
        'Servicio de interés: ' + service + '\n' +
        'Consulta: ' + message
    };
  }

  function initContactSection() {
    var form = document.getElementById('home-contact-form');
    var emailBtn = document.getElementById('contact-email-btn');
    var qrBtn = document.getElementById('open-qr-btn');
    var UI = window.MEJ.UI;

    if (qrBtn) {
      qrBtn.addEventListener('click', function () {
        UI.openModal('qr-modal');
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateContactForm(form)) {
          UI.showToast('Revisa los campos obligatorios del formulario.');
          return;
        }
        var payload = buildContactPayload();
        window.open(UI.buildWhatsAppUrl(payload.text), '_blank', 'noopener,noreferrer');
        UI.showToast('Abriendo WhatsApp con tu mensaje preparado...');
      });
    }

    if (emailBtn && form) {
      emailBtn.addEventListener('click', function () {
        if (!validateContactForm(form)) {
          UI.showToast('Completa los campos requeridos antes de enviar por correo.');
          return;
        }
        var payload = buildContactPayload();
        var subject = 'Consulta Web — ' + payload.service + ' (' + payload.name + ')';
        window.location.href = UI.buildMailtoUrl(subject, payload.text);
        UI.showToast('Abriendo tu cliente de correo...');
      });
    }
  }

  function initHome() {
    initServicesExplorer();
    initMediaShowcase();
    initContactSection();
  }

  window.MEJ.Home = {
    init: initHome
  };
})(window, document);
