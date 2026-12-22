(function (window, document) {
  'use strict';

  window.MEJ = window.MEJ || {};

  function populateCategorySelect(group, selectedCategory) {
    var catSelect = document.getElementById('admin-category');
    if (!catSelect) return;

    var categories = window.MEJ.DATA.getCategories().filter(function (c) {
      return !group || c.group === group;
    });

    catSelect.innerHTML = categories
      .map(function (c) {
        var sel = selectedCategory && c.name === selectedCategory ? ' selected' : '';
        return '<option value="' + window.MEJ.UI.escapeHtml(c.name) + '"' + sel + '>' + window.MEJ.UI.escapeHtml(c.name) + '</option>';
      })
      .join('');
  }

  function renderAdminList() {
    var listEl = document.getElementById('admin-pro-list');
    if (!listEl) return;

    var UI = window.MEJ.UI;
    var pros = window.MEJ.DATA.getProfessionals();

    listEl.innerHTML = pros
      .map(function (pro) {
        var groupLabel = pro.group === 'corporativo' ? 'Corporativo MEJ' : 'Oficios';
        return (
          '<div class="admin-pro-row">' +
            '<div>' +
              '<strong>' + UI.escapeHtml(pro.name) + '</strong>' +
              (pro.businessName ? ' <span class="form-hint" style="color: var(--brand-teal); font-weight: 600;">· ' + UI.escapeHtml(pro.businessName) + '</span>' : '') +
              ' <span class="form-hint">(' + UI.escapeHtml(groupLabel) + ' · ' + UI.escapeHtml(pro.category) + ')</span>' +
              '<div class="form-hint">' + UI.escapeHtml(pro.role) +
                (pro.clientSince ? ' · Cliente MEJ ' + UI.escapeHtml(pro.clientSince) : '') +
                (pro.verified === false ? ' · No verificado' : ' · Verificado') +
              '</div>' +
            '</div>' +
            '<div style="display: flex; gap: 0.45rem;">' +
              '<button type="button" class="btn btn--outline btn--sm" data-admin-edit="' + UI.escapeHtml(pro.id) + '">Editar</button>' +
              '<button type="button" class="btn btn--outline btn--sm" data-admin-delete="' + UI.escapeHtml(pro.id) + '" style="color: var(--status-error);">Eliminar</button>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function resetAdminForm() {
    var form = document.getElementById('admin-pro-form');
    if (!form) return;
    form.reset();
    document.getElementById('admin-edit-id').value = '';
    document.getElementById('admin-form-heading').textContent = 'Agregar nuevo profesional';
    document.getElementById('admin-submit-btn').textContent = 'Guardar Profesional';
    document.getElementById('admin-cancel-edit-btn').hidden = true;
    populateCategorySelect('oficios');
  }

  function loadProForEdit(proId) {
    var pros = window.MEJ.DATA.getProfessionals();
    var pro = pros.find(function (p) { return p.id === proId; });
    if (!pro) return;

    document.getElementById('admin-edit-id').value = pro.id;
    document.getElementById('admin-name').value = pro.name || '';
    document.getElementById('admin-business-name').value = pro.businessName || '';
    document.getElementById('admin-group').value = pro.group || 'oficios';
    populateCategorySelect(pro.group, pro.category);
    document.getElementById('admin-custom-category').value = '';
    document.getElementById('admin-specialty-label').value = pro.specialty || '';
    document.getElementById('admin-client-since').value = pro.clientSince || '';
    document.getElementById('admin-verified').value = pro.verified === false ? 'false' : 'true';
    document.getElementById('admin-role').value = pro.role || '';
    document.getElementById('admin-exp').value = pro.experienceYears || 5;
    document.getElementById('admin-zone').value = pro.zone || '';
    document.getElementById('admin-lang').value = pro.languages || 'Bilingüe';
    document.getElementById('admin-photo').value = pro.photo || '';
    document.getElementById('admin-whatsapp').value = pro.whatsapp || '';
    document.getElementById('admin-mej-services').value = pro.mejServices || '';
    document.getElementById('admin-contact-info').value = pro.contactInfo || '';
    document.getElementById('admin-short-desc').value = pro.shortDescription || '';
    document.getElementById('admin-skills').value = (pro.skills || []).join(', ');
    document.getElementById('admin-services-offered').value = (pro.servicesOffered || []).join(', ');
    document.getElementById('admin-work-approach').value = pro.workApproach || '';
    document.getElementById('admin-experience-highlights').value = (pro.experienceHighlights || []).join('\n');
    document.getElementById('admin-bio').value = pro.bio || '';

    document.getElementById('admin-form-heading').textContent = 'Editando a ' + pro.name;
    document.getElementById('admin-submit-btn').textContent = 'Actualizar Profesional';
    document.getElementById('admin-cancel-edit-btn').hidden = false;
  }

  function exportUpdatedJsFile() {
    var categories = window.MEJ.DATA.getCategories();
    var pros = window.MEJ.DATA.getProfessionals();

    var content =
      '/* Archivo exportado desde el panel local de MEJ MULTISERVICES INC */\n' +
      '/* Reemplaza el contenido de js/data/professionals.js si deseas fijar estos cambios */\n\n' +
      '(function (window) {\n' +
      "  'use strict';\n\n" +
      '  window.MEJ = window.MEJ || {};\n' +
      "  var STORAGE_PROS_KEY = 'mej_directory_professionals_v1';\n" +
      "  var STORAGE_CATS_KEY = 'mej_directory_categories_v1';\n\n" +
      '  var GROUPS = ' + JSON.stringify(window.MEJ.DATA.GROUPS, null, 2) + ';\n\n' +
      '  var DEFAULT_CATEGORIES = ' + JSON.stringify(categories, null, 2) + ';\n\n' +
      '  var DEFAULT_PROFESSIONALS = ' + JSON.stringify(pros, null, 2) + ';\n\n' +
      '  function safeParse(raw, fallback) { try { var p = JSON.parse(raw); return Array.isArray(p) ? p : fallback; } catch (e) { return fallback; } }\n' +
      '  function clone(d) { return JSON.parse(JSON.stringify(d)); }\n' +
      '  function getCategories() { try { var s = localStorage.getItem(STORAGE_CATS_KEY); return s ? safeParse(s, clone(DEFAULT_CATEGORIES)) : clone(DEFAULT_CATEGORIES); } catch (e) { return clone(DEFAULT_CATEGORIES); } }\n' +
      '  function saveCategories(c) { try { localStorage.setItem(STORAGE_CATS_KEY, JSON.stringify(c)); } catch (e) {} }\n' +
      '  function getProfessionals() { try { var s = localStorage.getItem(STORAGE_PROS_KEY); return s ? safeParse(s, clone(DEFAULT_PROFESSIONALS)) : clone(DEFAULT_PROFESSIONALS); } catch (e) { return clone(DEFAULT_PROFESSIONALS); } }\n' +
      '  function saveProfessionals(p) { try { localStorage.setItem(STORAGE_PROS_KEY, JSON.stringify(p)); } catch (e) {} }\n' +
      '  function resetDirectory() { try { localStorage.removeItem(STORAGE_PROS_KEY); localStorage.removeItem(STORAGE_CATS_KEY); } catch (e) {} return { categories: clone(DEFAULT_CATEGORIES), professionals: clone(DEFAULT_PROFESSIONALS) }; }\n\n' +
      '  window.MEJ.DATA = { GROUPS: GROUPS, DEFAULT_CATEGORIES: DEFAULT_CATEGORIES, DEFAULT_PROFESSIONALS: DEFAULT_PROFESSIONALS, getCategories: getCategories, saveCategories: saveCategories, getProfessionals: getProfessionals, saveProfessionals: saveProfessionals, resetDirectory: resetDirectory };\n' +
      '})(window);\n';

    var blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'professionals.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    window.MEJ.UI.showToast('Archivo professionals.js descargado.');
  }

  function initAdmin() {
    var openBtn = document.getElementById('open-admin-btn');
    var groupSelect = document.getElementById('admin-group');
    var listEl = document.getElementById('admin-pro-list');
    var form = document.getElementById('admin-pro-form');
    var cancelBtn = document.getElementById('admin-cancel-edit-btn');
    var exportBtn = document.getElementById('admin-export-btn');
    var resetBtn = document.getElementById('admin-reset-btn');
    var UI = window.MEJ.UI;

    if (openBtn) {
      openBtn.addEventListener('click', function () {
        renderAdminList();
        resetAdminForm();
        UI.openModal('admin-modal');
      });
    }

    if (groupSelect) {
      groupSelect.addEventListener('change', function () {
        populateCategorySelect(groupSelect.value);
      });
    }

    if (listEl) {
      listEl.addEventListener('click', function (e) {
        var editBtn = e.target.closest('[data-admin-edit]');
        if (editBtn) {
          loadProForEdit(editBtn.getAttribute('data-admin-edit'));
          return;
        }

        var delBtn = e.target.closest('[data-admin-delete]');
        if (delBtn) {
          var id = delBtn.getAttribute('data-admin-delete');
          var pros = window.MEJ.DATA.getProfessionals();
          var target = pros.find(function (p) { return p.id === id; });
          if (!target) return;

          if (window.confirm('¿Deseas eliminar a "' + target.name + '" del directorio?')) {
            var next = pros.filter(function (p) { return p.id !== id; });
            window.MEJ.DATA.saveProfessionals(next);
            renderAdminList();
            if (window.MEJ.Directory) window.MEJ.Directory.refresh();
            UI.showToast('Profesional eliminado del directorio.');
          }
        }
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('admin-name').value.trim();
        var businessName = document.getElementById('admin-business-name').value.trim();
        var group = document.getElementById('admin-group').value;
        var customCat = document.getElementById('admin-custom-category').value.trim();
        var category = customCat || document.getElementById('admin-category').value;
        var specialtyLabel = document.getElementById('admin-specialty-label').value.trim();
        var clientSince = document.getElementById('admin-client-since').value.trim();
        var verified = document.getElementById('admin-verified').value !== 'false';
        var role = document.getElementById('admin-role').value.trim();
        var exp = Number(document.getElementById('admin-exp').value) || 5;
        var zone = document.getElementById('admin-zone').value.trim() || 'Tampa, FL';
        var lang = document.getElementById('admin-lang').value;
        var photo = document.getElementById('admin-photo').value.trim();
        var whatsapp = document.getElementById('admin-whatsapp').value.trim();
        var mejServices = document.getElementById('admin-mej-services').value.trim();
        var contactInfo = document.getElementById('admin-contact-info').value.trim();
        var shortDescription = document.getElementById('admin-short-desc').value.trim();
        var skillsRaw = document.getElementById('admin-skills').value.trim();
        var servicesOfferedRaw = document.getElementById('admin-services-offered').value.trim();
        var workApproach = document.getElementById('admin-work-approach').value.trim();
        var highlightsRaw = document.getElementById('admin-experience-highlights').value.trim();
        var bio = document.getElementById('admin-bio').value.trim();
        var editId = document.getElementById('admin-edit-id').value;

        if (!name || !role || !skillsRaw || !bio) {
          UI.showToast('Completa nombre, título, conocimientos y descripción.');
          return;
        }

        // Si el usuario escribió una nueva categoría, registrarla automáticamente
        if (customCat) {
          var cats = window.MEJ.DATA.getCategories();
          var exists = cats.some(function (c) {
            return c.name.toLowerCase() === customCat.toLowerCase();
          });
          if (!exists) {
            cats.push({ name: customCat, group: group });
            window.MEJ.DATA.saveCategories(cats);
          }
        }

        var skills = skillsRaw.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        var servicesOffered = servicesOfferedRaw
          ? servicesOfferedRaw.split(',').map(function (s) { return s.trim(); }).filter(Boolean)
          : [];
        var experienceHighlights = highlightsRaw
          ? highlightsRaw.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean)
          : [];
        var pros = window.MEJ.DATA.getProfessionals();

        if (editId) {
          pros = pros.map(function (p) {
            if (p.id !== editId) return p;
            return Object.assign({}, p, {
              name: name,
              businessName: businessName,
              specialty: specialtyLabel,
              clientSince: clientSince,
              verified: verified,
              group: group,
              category: category,
              role: role,
              experienceYears: exp,
              zone: zone,
              languages: lang,
              photo: photo,
              whatsapp: whatsapp,
              mejServices: mejServices,
              contactInfo: contactInfo,
              shortDescription: shortDescription,
              skills: skills,
              servicesOffered: servicesOffered,
              workApproach: workApproach,
              experienceHighlights: experienceHighlights.length ? experienceHighlights : (p.experienceHighlights || []),
              bio: bio
            });
          });
          UI.showToast('Profesional actualizado correctamente.');
        } else {
          var prefix = group === 'corporativo' ? 'MEJ-' : 'OFI-';
          var newId = prefix + String(Date.now()).slice(-4);
          pros.push({
            id: newId,
            name: name,
            businessName: businessName,
            specialty: specialtyLabel,
            clientSince: clientSince,
            verified: verified,
            group: group,
            category: category,
            role: role,
            experienceYears: exp,
            zone: zone,
            languages: lang,
            photo: photo,
            whatsapp: whatsapp,
            featured: false,
            responseTime: '24 horas',
            shortDescription: shortDescription,
            mejServices: mejServices,
            contactInfo: contactInfo,
            bio: bio,
            skills: skills,
            servicesOffered: servicesOffered,
            workApproach: workApproach,
            experienceHighlights: experienceHighlights.length
              ? experienceHighlights
              : [
                  exp + ' años de experiencia en ' + category + '.',
                  'Especialista disponible para cotizaciones a través de MEJ MULTISERVICES INC.'
                ]
          });
          UI.showToast('Profesional agregado al directorio.');
        }

        window.MEJ.DATA.saveProfessionals(pros);
        renderAdminList();
        resetAdminForm();
        if (window.MEJ.Directory) window.MEJ.Directory.refresh();
      });
    }

    if (cancelBtn) {
      cancelBtn.addEventListener('click', resetAdminForm);
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', exportUpdatedJsFile);
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (window.confirm('¿Restaurar los profesionales y categorías iniciales? Se perderán las ediciones locales no exportadas.')) {
          window.MEJ.DATA.resetDirectory();
          renderAdminList();
          resetAdminForm();
          if (window.MEJ.Directory) window.MEJ.Directory.refresh();
          UI.showToast('Directorio restaurado a su base inicial.');
        }
      });
    }
  }

  window.MEJ.Admin = {
    init: initAdmin
  };
})(window, document);
