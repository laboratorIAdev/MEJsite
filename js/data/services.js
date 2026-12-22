(function (window) {
  'use strict';

  window.MEJ = window.MEJ || {};

  window.MEJ.SERVICES = [
    {
      id: 'impuestos',
      title: 'Impuestos',
      subtitle: 'Preparación para personas y negocios',
      eyebrow: 'Área Tributaria',
      description:
        'Planificación y preparación precisa de declaraciones personales y corporativas, maximizando deducciones legales y asegurando el cumplimiento oportuno.',
      highlights: [
        'Declaraciones individuales (Form 1040) y de trabajadores independientes (Schedule C).',
        'Impuestos corporativos para LLC, S-Corp y C-Corp.',
        'Revisión preventiva, enmiendas y acompañamiento ante requerimientos.',
        'Estrategias fiscales claras para emprendedores desde su primer año.'
      ],
      directoryCategory: 'Impuestos',
      contactOption: 'Impuestos (Personas o Negocios)'
    },
    {
      id: 'registro',
      title: 'Registro de empresas',
      subtitle: 'Corporaciones, LLC y obtención del EIN',
      eyebrow: 'Creación Desde Cero',
      description:
        'Te ayudamos a crear tu compañía desde cero con la estructura legal y tributaria adecuada para proteger tu patrimonio personal y operar formalmente.',
      highlights: [
        'Verificación de disponibilidad de nombre y registro estatal de LLC o Corporación.',
        'Obtención inmediata del número de identificación patronal (EIN) ante el IRS.',
        'Acuerdos operativos (Operating Agreement) y documentación inicial.',
        'Orientación sobre licencias locales y apertura de cuenta bancaria comercial.'
      ],
      directoryCategory: 'Registro de Empresas (LLC & EIN)',
      contactOption: 'Creación de compañía (LLC / Corp / EIN)'
    },
    {
      id: 'nomina',
      title: 'Nómina y contabilidad',
      subtitle: 'Payroll & Bookkeeping',
      eyebrow: 'Control Financiero',
      description:
        'Mantén tus finanzas ordenadas y a tu equipo pagado a tiempo con reportes mensuales claros, conciliaciones bancarias y cálculo exacto de retenciones.',
      highlights: [
        'Procesamiento puntual de nómina (Payroll) y emisión de formularios W-2 / 1099.',
        'Registro contable mensual (Bookkeeping) y conciliación de cuentas.',
        'Estados financieros (P&L y Balance General) listos para bancos o inversionistas.',
        'Control de gastos deducibles y flujo de caja operativo.'
      ],
      directoryCategory: 'Nómina y Contabilidad',
      contactOption: 'Nómina y contabilidad (Payroll & Bookkeeping)'
    },
    {
      id: 'seguros',
      title: 'Seguros para negocios',
      subtitle: 'Workers’ Compensation y Liability',
      eyebrow: 'Protección Empresarial',
      description:
        'Protege a tu compañía, a tus trabajadores y tus contratos comerciales con pólizas diseñadas para cumplir requisitos legales y exigencias de proyectos.',
      highlights: [
        'Pólizas de General Liability para protección frente a terceros y clientes.',
        'Cobertura de Workers’ Compensation ajustada al tamaño de tu equipo.',
        'Emisión rápida de Certificados de Seguro (COI) para contratistas y locales.',
        'Evaluación de riesgos para empresas de construcción, servicios y comercio.'
      ],
      directoryCategory: 'Seguros para Negocios',
      contactOption: "Seguros para negocios (Workers' Comp / Liability)"
    },
    {
      id: 'notaria',
      title: 'Servicios de notaría',
      subtitle: 'Certificación y formalización de documentos',
      eyebrow: 'Fe Pública',
      description:
        'Validación oficial y ágil de firmas, poderes, contratos y declaraciones juradas para trámites personales, comerciales o inmobiliarios.',
      highlights: [
        'Notarización presencial de cartas de autorización, poderes y acuerdos.',
        'Certificación de copias, declaraciones juradas (Affidavits) y contratos.',
        'Revisión documental previa para evitar rechazos o retrasos.',
        'Atención coordinada con trámites de constitución de empresa.'
      ],
      directoryCategory: 'Servicios de Notaría',
      contactOption: 'Servicios de notaría'
    }
  ];
})(window);
