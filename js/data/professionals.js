/* ==========================================================================
   BASE DE DATOS EDITABLE DEL DIRECTORIO — MEJ MULTISERVICES INC
   --------------------------------------------------------------------------
   INSTRUCCIONES DE ADMINISTRACIÓN MANUAL:
   1. Para agregar una nueva categoría o especialidad, añádela en DEFAULT_CATEGORIES
      indicando si pertenece a "corporativo" o a "oficios".
   2. Para agregar, editar o eliminar un profesional, modifica DEFAULT_PROFESSIONALS
      siguiendo el mismo formato de objeto.
   3. También puedes gestionar todo visualmente desde el botón "Administrar Directorio"
      en la pestaña "Encuentra tu Profesional" y exportar este archivo ya listo.
   ========================================================================== */

(function (window) {
  'use strict';

  window.MEJ = window.MEJ || {};

  var STORAGE_PROS_KEY = 'mej_directory_professionals_v1';
  var STORAGE_CATS_KEY = 'mej_directory_categories_v1';

  var GROUPS = {
    corporativo: {
      id: 'corporativo',
      label: 'Servicios Corporativos MEJ',
      badge: 'Servicio Corporativo MEJ',
      description: 'Especialistas oficiales en impuestos, creación de compañías (LLC/EIN), nómina, seguros y notaría.'
    },
    oficios: {
      id: 'oficios',
      label: 'Oficios y Especialidades',
      badge: 'Oficio & Especialidad',
      description: 'Trabajadores calificados, contratistas y técnicos recomendados para proyectos residenciales y comerciales.'
    }
  };

  var DEFAULT_CATEGORIES = [
    // Grupo: Servicios Corporativos de MEJ MULTISERVICES INC
    { name: 'Impuestos', group: 'corporativo' },
    { name: 'Registro de Empresas (LLC & EIN)', group: 'corporativo' },
    { name: 'Nómina y Contabilidad', group: 'corporativo' },
    { name: 'Seguros para Negocios', group: 'corporativo' },
    { name: 'Servicios de Notaría', group: 'corporativo' },

    // Grupo: Oficios y Especialidades del Directorio
    { name: 'Pintores', group: 'oficios' },
    { name: 'Constructores', group: 'oficios' },
    { name: 'Electricistas', group: 'oficios' },
    { name: 'Plomeros', group: 'oficios' },
    { name: 'Técnicos', group: 'oficios' },
    { name: 'Personal de mantenimiento', group: 'oficios' },
    { name: 'Otros profesionales', group: 'oficios' }
  ];

  var DEFAULT_PROFESSIONALS = [
    // ----------------- SERVICIOS CORPORATIVOS MEJ -----------------
    {
      id: 'MEJ-001',
      name: 'María Jiménez',
      group: 'corporativo',
      category: 'Registro de Empresas (LLC & EIN)',
      role: 'Directora · Especialista en Creación de Empresas e Impuestos',
      experienceYears: 14,
      zone: 'Tampa Bay, FL & Remoto',
      languages: 'Bilingüe',
      photo: 'assets/images/maria-jimenez.png',
      featured: true,
      responseTime: 'Mismo día hábil',
      bio: 'Fundadora y rostro principal de MEJ MULTISERVICES INC. Especializada en acompañar a emprendedores desde cero en la creación de LLC y Corporaciones, obtención de EIN, preparación de impuestos y estructuración administrativa integral.',
      skills: ['Constitución de LLC y Corp', 'Obtención de EIN', 'Impuestos Personales y Comerciales', 'Asesoría Desde Cero'],
      experienceHighlights: [
        'Más de 14 años guiando a nuevos empresarios hispanos en la formalización de negocios.',
        'Estructuración integral de compañías en sectores de construcción, comercio y servicios.',
        'Atención directa y seguimiento personalizado durante todo el año fiscal.'
      ]
    },
    {
      id: 'MEJ-002',
      name: 'Valeria Mendoza',
      group: 'corporativo',
      category: 'Impuestos',
      role: 'Especialista Senior en Preparación de Impuestos',
      experienceYears: 9,
      zone: 'Tampa, FL & Atención Virtual',
      languages: 'Bilingüe',
      photo: '',
      featured: true,
      responseTime: 'Menos de 4 horas',
      bio: 'Asesora tributaria enfocada en declaraciones individuales y empresariales, optimización legal de deducciones para contratistas independientes (1099) y cumplimiento trimestral.',
      skills: ['Impuestos 1040 & Schedule C', 'Impuestos Corporativos', 'Planificación Fiscal', 'Enmiendas IRS'],
      experienceHighlights: [
        'Gestión de más de 600 declaraciones anuales para personas y pequeñas empresas.',
        'Especialidad en deducciones para trabajadores de oficios, contratistas y flotas.',
        'Organización documental previa para cierres fiscales sin contratiempos.'
      ]
    },
    {
      id: 'MEJ-003',
      name: 'Daniela Ríos',
      group: 'corporativo',
      category: 'Nómina y Contabilidad',
      role: 'Contadora de Nómina y Bookkeeping',
      experienceYears: 8,
      zone: 'Tampa, Brandon & Remoto',
      languages: 'Bilingüe',
      photo: '',
      featured: false,
      responseTime: 'Mismo día hábil',
      bio: 'Encargada de mantener al día la contabilidad mensual, conciliaciones bancarias, pagos de nómina (Payroll) y generación de formularios W-2 y 1099 para empresas en crecimiento.',
      skills: ['Payroll Semanal y Quincenal', 'Bookkeeping Mensual', 'Formularios W-2 / 1099', 'Reportes P&L'],
      experienceHighlights: [
        'Implementación de sistemas contables ordenados para empresas recién creadas.',
        'Cálculo preciso de retenciones estatales y federales para equipos de 2 a 50 empleados.',
        'Preparación de estados financieros listos para créditos comerciales.'
      ]
    },
    {
      id: 'MEJ-004',
      name: 'Ricardo Salcedo',
      group: 'corporativo',
      category: 'Seguros para Negocios',
      role: 'Asesor en Seguros Comerciales y Coberturas',
      experienceYears: 11,
      zone: 'Florida Central & Tampa',
      languages: 'Bilingüe',
      photo: '',
      featured: true,
      responseTime: 'Menos de 6 horas',
      bio: 'Especialista en diseño de pólizas de Workers’ Compensation y General Liability para contratistas, empresas de mantenimiento, pintores, electricistas y comercios.',
      skills: ['Workers’ Compensation', 'General Liability', 'Certificados COI', 'Seguros para Contratistas'],
      experienceHighlights: [
        'Emisión ágil de certificados de seguro (COI) exigidos para firmar contratos.',
        'Auditoría de pólizas existentes para reducir primas innecesarias sin perder cobertura.',
        'Asesoría dedicada para empresas de construcción y servicios técnicos.'
      ]
    },
    {
      id: 'MEJ-005',
      name: 'Sofía Castellanos',
      group: 'corporativo',
      category: 'Servicios de Notaría',
      role: 'Notaria Pública y Gestión Documental',
      experienceYears: 7,
      zone: 'Tampa, FL (Presencial / Cita)',
      languages: 'Bilingüe',
      photo: '',
      featured: false,
      responseTime: 'Mismo día',
      bio: 'Servicios ágiles de notarización para contratos comerciales, autorizaciones de viaje, declaraciones juradas, actas corporativas y documentación legal cotidiana.',
      skills: ['Notarización de Contratos', 'Affidavits', 'Poderes y Autorizaciones', 'Documentos Corporativos'],
      experienceHighlights: [
        'Atención puntual con cita programada en oficina o coordinación empresarial.',
        'Verificación rigurosa de identidad y requisitos formales de cada documento.',
        'Soporte documental para apertura de compañías y trámites familiares.'
      ]
    },

    // ----------------- OFICIOS Y ESPECIALIDADES -----------------
    {
      id: 'OFI-101',
      name: 'Héctor Vargas',
      businessName: 'Solís Painting & Finishes LLC',
      specialty: 'Pintura',
      clientSince: '2021',
      group: 'oficios',
      category: 'Pintores',
      role: 'Maestro Pintor Residencial y Comercial',
      experienceYears: 12,
      zone: 'Tampa, FL',
      languages: 'Español',
      photo: '',
      featured: true,
      responseTime: 'Menos de 24 horas',
      shortDescription: 'Especialistas en renovar espacios residenciales y comerciales con acabados impecables en interiores, fachadas y restauración de gabinetes. Calidad y cumplimiento garantizado.',
      mejServices: 'Registro de empresas - Impuestos - Seguros para negocios.',
      servicesOffered: [],
      workApproach: '',
      contactInfo: '',
      bio: 'Especializado en pintura interior y exterior de viviendas, oficinas y locales comerciales. Acabados finos, preparación profesional de superficies, sellado impermeable y limpieza total al finalizar.',
      skills: ['Pintura Interior y Exterior', 'Acabados Comerciales', 'Drywall Patching', 'Lavado a Presión'],
      experienceHighlights: [
        'Más de 180 proyectos residenciales y comerciales entregados a tiempo.',
        'Cobertura en Tampa, Clearwater & St. Pete.',
        'Uso de pinturas de alto rendimiento resistentes a humedad y clima cálido.',
        'Presupuestos detallados por metro cuadrado o proyecto completo.'
      ]
    },
    {
      id: 'OFI-102',
      name: 'Roberto Fuentes',
      businessName: '',
      specialty: '',
      clientSince: '',
      group: 'oficios',
      category: 'Constructores',
      role: 'Contratista de Remodelación y Construcción',
      experienceYears: 16,
      zone: 'Tampa Bay & Alrededores',
      languages: 'Bilingüe',
      photo: '',
      featured: true,
      responseTime: 'Menos de 24 horas',
      shortDescription: '',
      mejServices: '',
      servicesOffered: [],
      workApproach: '',
      contactInfo: '',
      bio: 'Constructor enfocado en remodelaciones integrales de locales comerciales, oficinas, cocinas, baños y ampliaciones estructurales con supervisión de obra de principio a fin.',
      skills: ['Remodelación Comercial', 'Framing & Drywall', 'Instalación de Pisos', 'Supervisión de Obra'],
      experienceHighlights: [
        '16 años liderando cuadrillas de remodelación residencial y comercial.',
        'Coordinación de cronogramas cerrados para apertura rápida de negocios.',
        'Cumplimiento de normas de seguridad y estándares de construcción locales.'
      ]
    },
    {
      id: 'OFI-103',
      name: 'Miguel Ángel Paredes',
      businessName: '',
      specialty: '',
      clientSince: '',
      group: 'oficios',
      category: 'Electricistas',
      role: 'Electricista Certificado Residencial y Comercial',
      experienceYears: 13,
      zone: 'Tampa, Brandon & Wesley Chapel',
      languages: 'Bilingüe',
      photo: '',
      featured: true,
      responseTime: 'Urgencias el mismo día',
      shortDescription: '',
      mejServices: '',
      servicesOffered: [],
      workApproach: '',
      contactInfo: '',
      bio: 'Instalación, diagnóstico y modernización de sistemas eléctricos, actualización de paneles de 200A, iluminación LED comercial, tomas dedicadas y corrección de fallas.',
      skills: ['Paneles Eléctricos 200A', 'Iluminación Comercial LED', 'Diagnóstico de Cortos', 'Cableado Estructurado'],
      experienceHighlights: [
        'Amplia experiencia en adecuaciones eléctricas para oficinas, restaurantes y talleres.',
        'Pruebas de carga y balanceo de circuitos siguiendo códigos de seguridad.',
        'Atención rápida para fallas críticas e inspecciones técnicas.'
      ]
    },
    {
      id: 'OFI-104',
      name: 'Javier Delgado',
      businessName: '',
      specialty: '',
      clientSince: '',
      group: 'oficios',
      category: 'Plomeros',
      role: 'Especialista en Plomería y Detección de Fugas',
      experienceYears: 10,
      zone: 'Tampa, Riverview & Plant City',
      languages: 'Español',
      photo: '',
      featured: false,
      responseTime: 'Atención en 2-4 horas',
      shortDescription: '',
      mejServices: '',
      servicesOffered: [],
      workApproach: '',
      contactInfo: '',
      bio: 'Reparación e instalación de tuberías PEX y cobre, calentadores de agua, destape de drenajes principales, reemplazo de grifería y atención de emergencias hidráulicas.',
      skills: ['Detección de Fugas', 'Calentadores de Agua', 'Destape de Drenajes', 'Tubería Comercial'],
      experienceHighlights: [
        'Solución definitiva de fugas ocultas sin demoliciones innecesarias.',
        'Instalación completa de plomería para remodelaciones de baños y locales.',
        'Servicio honesto con diagnóstico previo antes de iniciar trabajos.'
      ]
    },
    {
      id: 'OFI-105',
      name: 'Esteban Navarro',
      businessName: '',
      specialty: '',
      clientSince: '',
      group: 'oficios',
      category: 'Técnicos',
      role: 'Técnico Especialista en HVAC, Refrigeración y Equipos',
      experienceYears: 11,
      zone: 'Área Metropolitana de Tampa',
      languages: 'Bilingüe',
      photo: '',
      featured: false,
      responseTime: 'Mismo día hábil',
      shortDescription: '',
      mejServices: '',
      servicesOffered: [],
      workApproach: '',
      contactInfo: '',
      bio: 'Mantenimiento preventivo, diagnóstico electrónico y reparación de sistemas de aire acondicionado (HVAC), cuartos fríos comerciales, termostatos inteligentes y equipos eléctricos.',
      skills: ['Aire Acondicionado HVAC', 'Refrigeración Comercial', 'Mantenimiento Preventivo', 'Diagnóstico Técnico'],
      experienceHighlights: [
        'Planes de mantenimiento periódico para oficinas, bodegas y restaurantes.',
        'Optimización de consumo energético y limpieza profunda de ductos y unidades.',
        'Soporte técnico multimarca con garantía escrita en mano de obra.'
      ]
    },
    {
      id: 'OFI-106',
      name: 'Luis Fernando Ortiz',
      businessName: '',
      specialty: '',
      clientSince: '',
      group: 'oficios',
      category: 'Personal de mantenimiento',
      role: 'Especialista en Mantenimiento Integral (Handyman Pro)',
      experienceYears: 9,
      zone: 'Tampa, Carrollwood & Lutz',
      languages: 'Español',
      photo: '',
      featured: false,
      responseTime: 'Menos de 12 horas',
      shortDescription: '',
      mejServices: '',
      servicesOffered: [],
      workApproach: '',
      contactInfo: '',
      bio: 'Mantenimiento preventivo y correctivo para propiedades, oficinas y viviendas: reparación de puertas, cerraduras, montaje de mobiliario, resanes, sellados y mejoras generales.',
      skills: ['Mantenimiento de Propiedades', 'Carpintería Menor', 'Instalación de Accesorios', 'Reparaciones Generales'],
      experienceHighlights: [
        'Aliado confiable para administradores de propiedades y locales comerciales.',
        'Resolución de múltiples tareas pendientes en una sola visita eficiente.',
        'Puntualidad, orden y cuidado en espacios ocupados.'
      ]
    },
    {
      id: 'OFI-107',
      name: 'Camila Herrera',
      businessName: '',
      specialty: '',
      clientSince: '',
      group: 'oficios',
      category: 'Otros profesionales',
      role: 'Diseñadora de Espacios Comerciales y Señalética',
      experienceYears: 8,
      zone: 'Tampa Bay & Remoto',
      languages: 'Bilingüe',
      photo: '',
      featured: false,
      responseTime: '24 horas hábiles',
      shortDescription: '',
      mejServices: '',
      servicesOffered: [],
      workApproach: '',
      contactInfo: '',
      bio: 'Profesional especializada en adecuación visual de oficinas y negocios nuevos: distribución funcional, selección de acabados, identidad física del local y coordinación de proveedores.',
      skills: ['Diseño de Oficinas', 'Imagen Comercial', 'Planos de Distribución', 'Asesoría de Acabados'],
      experienceHighlights: [
        'Más de 45 locales y oficinas diseñados para emprendedores que inician operaciones.',
        'Optimización de presupuestos combinando estética corporativa y durabilidad.',
        'Trabajo coordinado con constructores, pintores y electricistas del directorio.'
      ]
    }
  ];

  function safeParse(raw, fallback) {
    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function clone(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function getCategories() {
    try {
      var saved = window.localStorage.getItem(STORAGE_CATS_KEY);
      if (saved) {
        return safeParse(saved, clone(DEFAULT_CATEGORIES));
      }
    } catch (e) {
      // Fallback en memoria si localStorage está bloqueado
    }
    return clone(DEFAULT_CATEGORIES);
  }

  function saveCategories(categories) {
    try {
      window.localStorage.setItem(STORAGE_CATS_KEY, JSON.stringify(categories));
    } catch (e) {
      // Ignorar si almacenamiento local no disponible
    }
  }

  function hydrateNewFields(list) {
    var defaultById = {};
    DEFAULT_PROFESSIONALS.forEach(function (d) { defaultById[d.id] = d; });
    var keys = ['businessName', 'specialty', 'clientSince', 'shortDescription', 'mejServices', 'servicesOffered', 'workApproach', 'contactInfo', 'whatsapp', 'verified'];

    return list.map(function (item) {
      var def = defaultById[item.id];
      var copy = Object.assign({}, item);
      keys.forEach(function (k) {
        if (copy[k] === undefined) {
          if (k === 'verified') {
            copy[k] = def && def.verified !== undefined ? def.verified : true;
          } else if (k === 'servicesOffered') {
            copy[k] = def && def.servicesOffered !== undefined ? def.servicesOffered : [];
          } else {
            copy[k] = def && def[k] !== undefined ? def[k] : '';
          }
        }
      });
      if (def && item.id === 'OFI-101' && item.zone === 'Tampa, Clearwater & St. Pete' && !item.businessName) {
        copy.zone = def.zone;
      }
      return copy;
    });
  }

  function getProfessionals() {
    try {
      var saved = window.localStorage.getItem(STORAGE_PROS_KEY);
      if (saved) {
        return hydrateNewFields(safeParse(saved, clone(DEFAULT_PROFESSIONALS)));
      }
    } catch (e) {
      // Fallback en memoria
    }
    return hydrateNewFields(clone(DEFAULT_PROFESSIONALS));
  }

  function saveProfessionals(pros) {
    try {
      window.localStorage.setItem(STORAGE_PROS_KEY, JSON.stringify(pros));
    } catch (e) {
      // Ignorar si almacenamiento local no disponible
    }
  }

  function resetDirectory() {
    try {
      window.localStorage.removeItem(STORAGE_PROS_KEY);
      window.localStorage.removeItem(STORAGE_CATS_KEY);
    } catch (e) {
      // Ignorar
    }
    return {
      categories: clone(DEFAULT_CATEGORIES),
      professionals: clone(DEFAULT_PROFESSIONALS)
    };
  }

  window.MEJ.DATA = {
    GROUPS: GROUPS,
    DEFAULT_CATEGORIES: DEFAULT_CATEGORIES,
    DEFAULT_PROFESSIONALS: DEFAULT_PROFESSIONALS,
    getCategories: getCategories,
    saveCategories: saveCategories,
    getProfessionals: getProfessionals,
    saveProfessionals: saveProfessionals,
    resetDirectory: resetDirectory
  };
})(window);
