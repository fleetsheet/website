import type { McpContent } from '@/data/mcp-types'

export const mcp: McpContent = {
  labels: {
    eyebrow: 'Fleet MCP',
    description:
      'Fleet MCP conecta sus sitios con el asistente de IA que su equipo ya usa. Haga una pregunta en lenguaje natural y Fleet responde con datos en tiempo real.',
    connected: 'Conectado a Fleet',
    repair: {
      nav: ['Costes de activos', 'Rendimiento de sitios', 'Mantenimiento del mes'],
      columns: ['Activo', 'Sitio', 'Reparaciones', 'Gasto', 'Veredicto'],
      replace: 'Sustituir',
      repair: 'Reparar',
      phoneRepairs: 'Reparaciones, últimos 12 meses',
      phoneQuote: 'Presupuesto de sustitución',
      progressNote: 'Las reparaciones ya suman el {percent} % del coste de sustitución',
      recommendation: 'Recomendación: sustituir',
    },
    due: {
      columns: ['Sitio', 'Pendiente', 'Plazo', 'Si se retrasa'],
      days: {
        thu: 'Vence jue.',
        fri: 'Vence vie.',
        sat: 'Vence sáb.',
      },
    },
  },
  pages: {
    overview: [
      {
        kind: 'kpi',
        title: 'Vea lo que el mantenimiento cuesta realmente en cada sitio',
        question:
          'Con la ocupación actual, ¿qué porcentaje de los ingresos se lleva el mantenimiento programado en toda la cartera?',
        source: 'Fleet · Arrendamiento, ingresos y mantenimiento programado · 14 sitios',
        answer:
          'En 14 sitios con un 89 % de ocupación, el mantenimiento programado se lleva el 6,1 % de los ingresos mensuales.',
        stats: [
          {
            label: 'Ocupación',
            value: '89 %',
            note: '612 de 688 unidades arrendadas',
          },
          {
            label: 'Ingresos mensuales',
            value: '$3,9M',
            note: 'Rentas y gastos de servicio',
          },
          {
            label: 'Mantenimiento programado',
            value: '$238.000',
            note: 'Trabajos programados, este mes',
          },
          {
            label: 'Peso en ingresos',
            value: '6,1 %',
            note: 'Mantenimiento ÷ ingresos',
          },
        ],
      },
    ],
    webAndMobile: [
      {
        kind: 'repair',
        title: 'Respuestas sobre el terreno, no solo en la oficina',
        question: '¿A qué activos han acudido más mis técnicos este trimestre?',
        source: 'Fleet · Órdenes de trabajo móviles, últimos 90 días',
        answer:
          'Tres activos suman el 58 % de los avisos este trimestre. El grupo de presión de Riverside es el que hay que sustituir:',
        rows: [
          {
            name: 'Grupo de presión P-1',
            site: 'Riverside Residences',
            count: 7,
            cost: '$12,900',
            replace: true,
          },
          {
            name: 'Barrera de aparcamiento B-2',
            site: 'Northgate Mall',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: 'Motor de puerta del vestíbulo D-4',
            site: 'Tower B',
            count: 4,
            cost: '$3,100',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos el grupo de presión de Riverside?',
          source: 'Fleet · Historial del activo P-1',
          repairs: '$21,700',
          quote: '$34,000',
          progress: 64,
          reason:
            'Los técnicos registraron 7 avisos en 90 días por la misma avería del sello. Sustituirlo cuesta menos que otro año de reparaciones.',
        },
      },
    ],
    integrations: [
      {
        kind: 'kpi',
        title: 'Una pregunta sobre todos los sistemas que conecte',
        question:
          '¿Qué porcentaje de los ingresos se llevó el mantenimiento en Harbour Point el mes pasado, según nuestros datos de ERP y arrendamiento?',
        source:
          'Fleet · Facturas del ERP, sistema de arrendamiento y órdenes de trabajo · Harbour Point',
        answer:
          'Combinando sus facturas del ERP con los datos de arrendamiento, el mantenimiento se llevó el 7,0 % de los ingresos de Harbour Point el mes pasado.',
        stats: [
          {
            label: 'Ocupación',
            value: '92 %',
            note: 'De su sistema de arrendamiento',
          },
          {
            label: 'Ingresos mensuales',
            value: '$412.000',
            note: 'De su ERP',
          },
          {
            label: 'Gasto en mantenimiento',
            value: '$28.800',
            note: 'Facturas vinculadas a órdenes de trabajo',
          },
          {
            label: 'Peso en ingresos',
            value: '7,0 %',
            note: 'Mantenimiento ÷ ingresos',
          },
        ],
      },
    ],
    runnerAi: [
      {
        kind: 'repair',
        title: 'Deje de pagar por reparar lo que debería sustituir',
        question: '¿Qué activos nos cuesta más seguir reparando?',
        source: 'Fleet · Órdenes de trabajo + costes de activos, últimos 90 días',
        answer:
          'Tres activos suman el 61 % del gasto en reparaciones este trimestre. La enfriadora de Harbour Point es la que hay que sustituir:',
        rows: [
          {
            name: 'Enfriadora CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: 'Escalera mecánica E-1',
            site: 'Northgate Mall',
            count: 4,
            cost: '$9,750',
            replace: false,
          },
          {
            name: 'Climatizadora AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos la enfriadora de Harbour Point?',
          source: 'Fleet · Historial del activo CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            'A este ritmo, las reparaciones superarán el coste de sustitución en unos 4 meses. 6 avisos en 90 días, siempre la misma avería del compresor.',
        },
      },
    ],
    fleetMail: [
      {
        kind: 'due',
        title: 'Sepa qué respuestas de proveedores están frenando el trabajo',
        question:
          '¿Qué presupuestos de proveedores siguen sin respuesta, y qué trabajos se retrasan si no contestan antes del fin de semana?',
        source: 'Fleet · Hilos de Fleet Mail y órdenes de trabajo abiertas',
        answer:
          '3 presupuestos siguen sin respuesta. Si no contestan antes del sábado, se retrasan 3 trabajos:',
        rows: [
          {
            site: 'Tower B',
            item: 'Presupuesto de reparación de la impermeabilización',
            due: 'thu',
            impact: 'La reparación pierde la ventana de buen tiempo',
          },
          {
            site: 'Northgate Mall',
            item: 'Presupuesto del pasamanos de la escalera mecánica',
            due: 'fri',
            impact: 'La escalera mecánica sigue cerrada el fin de semana',
          },
          {
            site: 'Harbour Point',
            item: 'Presupuesto de limpieza de la torre de refrigeración',
            due: 'fri',
            impact: 'La limpieza contra la legionela no llega a tiempo',
          },
        ],
      },
    ],
    workflowBuilder: [
      {
        kind: 'due',
        title: 'Detecte aprobaciones antes de que bloqueen un flujo',
        question:
          '¿Qué aprobaciones esperan en nuestros flujos de trabajo, y qué se detiene si nadie aprueba antes del fin de semana?',
        source: 'Fleet · Flujos pendientes de aprobación',
        answer:
          'Hay 4 aprobaciones pendientes. Si no se aprueban antes del sábado, 3 sitios se ven afectados:',
        rows: [
          {
            site: 'Harbour Point',
            item: 'Permiso de trabajos en caliente en la sala técnica',
            due: 'thu',
            impact: 'La reparación de tuberías de la enfriadora no puede empezar',
          },
          {
            site: 'Northgate Mall',
            item: 'Inducción de 2 limpiadores contratados',
            due: 'fri',
            impact: 'La limpieza a fondo del fin de semana va corta de personal',
          },
          {
            site: 'Tower B',
            item: 'Orden de compra de piezas de ascensor',
            due: 'fri',
            impact: 'El ascensor L2 sigue fuera de servicio',
          },
        ],
      },
    ],
    preventiveMaintenance: [
      {
        kind: 'due',
        title: 'Evite que el mantenimiento programado se retrase al fin de semana',
        question:
          '¿Qué tareas de mantenimiento programado siguen abiertas antes del fin de semana, y qué pasa si se retrasan?',
        source: 'Fleet · Plan de mantenimiento, esta semana',
        answer:
          '5 tareas de mantenimiento siguen abiertas antes del sábado. Si se retrasan, 3 sitios se ven afectados:',
        rows: [
          {
            site: 'Harbour Point',
            item: 'Revisión trimestral de la enfriadora',
            due: 'fri',
            impact: 'Se incumple una condición de la garantía',
          },
          {
            site: 'Tower B',
            item: 'Prueba del alumbrado de emergencia',
            due: 'thu',
            impact: 'El registro de seguridad contra incendios queda incompleto',
          },
          {
            site: 'Northgate Mall',
            item: 'Prueba semanal de la bomba de rociadores',
            due: 'fri',
            impact: 'El registro de pruebas para la aseguradora queda incompleto',
          },
        ],
      },
    ],
    reactiveMaintenance: [
      {
        kind: 'repair',
        title: 'Detecte las averías repetidas detrás de su mantenimiento correctivo',
        question: '¿Qué activos vuelven una y otra vez como trabajos correctivos?',
        source: 'Fleet · Órdenes de trabajo correctivas, últimos 90 días',
        answer:
          'Tres activos generaron 17 trabajos correctivos este trimestre. El fancoil de Tower B es el que hay que sustituir:',
        rows: [
          {
            name: 'Fancoil FCU-12',
            site: 'Tower B',
            count: 8,
            cost: '$7,900',
            replace: true,
          },
          {
            name: 'Persiana enrollable RS-3',
            site: 'Westport DC',
            count: 5,
            cost: '$4,600',
            replace: false,
          },
          {
            name: 'Fluxómetros de inodoros',
            site: 'Northgate Mall',
            count: 4,
            cost: '$1,800',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos el FCU-12 de Tower B?',
          source: 'Fleet · Historial del activo FCU-12',
          repairs: '$11,400',
          quote: '$14,500',
          progress: 79,
          reason:
            '8 trabajos correctivos en 90 días por la misma avería del motor. Dos reparaciones más superarían el coste de una unidad nueva.',
        },
      },
    ],
    analyticsReporting: [
      {
        kind: 'kpi',
        title: 'Analice el coste por sitio con una pregunta',
        question:
          '¿Cuánto costó el mantenimiento correctivo por metro cuadrado en cada sitio este trimestre?',
        source: 'Fleet · Órdenes de trabajo, facturas y superficies · 14 sitios',
        answer:
          'El mantenimiento correctivo costó de media $4,20 por metro cuadrado este trimestre, un 12 % menos que el trimestre anterior.',
        stats: [
          {
            label: 'Trabajos correctivos',
            value: '1.284',
            note: 'En 14 sitios',
          },
          {
            label: 'Gasto correctivo',
            value: '$486.000',
            note: 'Facturas vinculadas a trabajos',
          },
          {
            label: 'Superficie',
            value: '115.700 m²',
            note: 'Superficie alquilable',
          },
          {
            label: 'Coste por m²',
            value: '$4,20',
            note: '12 % menos que el trimestre anterior',
          },
        ],
      },
    ],
    assetManagement: [
      {
        kind: 'repair',
        title: 'Sepa cuándo mantener un activo cuesta más que sustituirlo',
        question: '¿Qué activos nos cuesta más seguir reparando?',
        source: 'Fleet · Inventario de activos + costes de reparación, últimos 12 meses',
        answer:
          'Tres activos suman el 54 % del gasto en reparaciones este año. La caldera de Tower B es la que hay que sustituir:',
        rows: [
          {
            name: 'Caldera B-1',
            site: 'Tower B',
            count: 9,
            cost: '$22,600',
            replace: true,
          },
          {
            name: 'Ascensor L2',
            site: 'Harbour Point',
            count: 5,
            cost: '$11,300',
            replace: false,
          },
          {
            name: 'Generador G-1',
            site: 'Westport DC',
            count: 3,
            cost: '$5,400',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos la caldera de Tower B?',
          source: 'Fleet · Historial del activo B-1',
          repairs: '$22,600',
          quote: '$41,000',
          progress: 55,
          reason:
            'La caldera tiene 19 años y ha fallado 9 veces este año. Las reparaciones superarán el coste de sustitución en 8 meses.',
        },
      },
    ],
    documentManagement: [
      {
        kind: 'due',
        title: 'No vuelva a perder la renovación de un certificado',
        question:
          '¿Qué certificados y permisos vencen antes del fin de semana, y qué pasa si caducan?',
        source: 'Fleet · Registro de documentos y fechas de vencimiento',
        answer: '3 documentos vencen antes del sábado. Si caducan, 3 sitios se ven afectados:',
        rows: [
          {
            site: 'Tower B',
            item: 'Certificado de inspección del ascensor',
            due: 'fri',
            impact: 'El ascensor L2 debe ponerse fuera de servicio',
          },
          {
            site: 'Northgate Mall',
            item: 'Certificado de mantenimiento de la alarma de incendios',
            due: 'thu',
            impact: 'La cobertura del seguro está en riesgo',
          },
          {
            site: 'Harbour Point',
            item: 'Inspección de equipo a presión',
            due: 'fri',
            impact: 'La sala de calderas no puede funcionar legalmente',
          },
        ],
      },
    ],
    auditTracking: [
      {
        kind: 'kpi',
        title: 'Responda a un auditor con una pregunta',
        question:
          '¿Cuántas inspecciones reglamentarias completamos a tiempo el trimestre pasado, y dónde están los huecos?',
        source: 'Fleet · Registro de auditoría, inspecciones y firmas · 14 sitios',
        answer:
          'El 97,8 % de las inspecciones reglamentarias se firmaron a tiempo el trimestre pasado. 9 se retrasaron, todas en dos sitios.',
        stats: [
          {
            label: 'Inspecciones previstas',
            value: '412',
            note: 'En 14 sitios',
          },
          {
            label: 'Firmadas a tiempo',
            value: '403',
            note: 'Con fotos y firma',
          },
          {
            label: 'Con retraso',
            value: '9',
            note: 'Tower B y Westport DC',
          },
          {
            label: 'Tasa de puntualidad',
            value: '97,8 %',
            note: 'Inspecciones firmadas a tiempo',
          },
        ],
      },
    ],
    cafm: [
      {
        kind: 'repair',
        title: 'Deje de pagar por reparar lo que debería sustituir',
        question: '¿Qué sistemas del edificio nos cuesta más seguir reparando?',
        source: 'Fleet · Órdenes de trabajo CAFM + costes de activos, últimos 90 días',
        answer:
          'Tres activos suman el 57 % del gasto en reparaciones este trimestre. La enfriadora de Harbour Point es la que hay que sustituir:',
        rows: [
          {
            name: 'Enfriadora CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: 'Ascensor L2',
            site: 'Tower B',
            count: 4,
            cost: '$8,900',
            replace: false,
          },
          {
            name: 'Climatizadora AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos la enfriadora de Harbour Point?',
          source: 'Fleet · Historial del activo CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            'A este ritmo, las reparaciones superarán el coste de sustitución en unos 4 meses. 6 avisos en 90 días, siempre la misma avería del compresor.',
        },
      },
      {
        kind: 'due',
        title: 'Mantenga cada edificio en cumplimiento hasta el fin de semana',
        question:
          '¿Qué revisiones reglamentarias vencen antes del fin de semana, y qué pasa si no se hacen?',
        source: 'Fleet · Plan de cumplimiento, esta semana',
        answer:
          '4 revisiones reglamentarias vencen antes del sábado. Si no se hacen, 3 sitios se ven afectados:',
        rows: [
          {
            site: 'Tower B',
            item: 'Inspección de puertas cortafuegos, plantas 4–8',
            due: 'fri',
            impact: 'La evaluación de riesgos de incendio señala un incumplimiento',
          },
          {
            site: 'Harbour Point',
            item: 'Control de temperatura del agua (legionela)',
            due: 'thu',
            impact: 'El registro de seguridad del agua queda incompleto',
          },
          {
            site: 'Northgate Mall',
            item: 'Revisión de seguridad del gas, zona de restauración',
            due: 'fri',
            impact: 'Las cocinas de la zona de restauración no pueden abrir',
          },
        ],
      },
    ],
    pms: [
      {
        kind: 'kpi',
        title: 'Gestione los gastos como porcentaje de la renta',
        question:
          'Con la ocupación actual, ¿qué porcentaje de la renta se lleva el mantenimiento en nuestros edificios residenciales?',
        source: 'Fleet · Contratos, padrón de rentas y mantenimiento · 6 edificios',
        answer:
          'Con un 94 % de ocupación, el mantenimiento se lleva el 8,2 % de la renta de sus 6 edificios residenciales este mes.',
        stats: [
          {
            label: 'Ocupación',
            value: '94 %',
            note: '451 de 480 unidades arrendadas',
          },
          {
            label: 'Renta mensual',
            value: '$1,08M',
            note: 'Padrón de rentas, este mes',
          },
          {
            label: 'Mantenimiento',
            value: '$88.600',
            note: 'Programado y correctivo',
          },
          {
            label: 'Peso en la renta',
            value: '8,2 %',
            note: 'Mantenimiento ÷ renta',
          },
        ],
      },
    ],
    workOrders: [
      {
        kind: 'due',
        title: 'Vea qué órdenes de trabajo van a incumplir su SLA',
        question: '¿Qué órdenes de trabajo abiertas incumplirán su SLA antes del fin de semana?',
        source: 'Fleet · Órdenes de trabajo abiertas y contadores de SLA',
        answer: '3 órdenes de trabajo incumplirán su SLA antes del sábado si nadie las asume hoy:',
        rows: [
          {
            site: 'Tower B',
            item: 'Puerta cortafuegos que no cierra, planta 6',
            due: 'thu',
            impact: 'SLA urgente incumplido, el riesgo de incendio sigue abierto',
          },
          {
            site: 'Harbour Point',
            item: 'Alarma de baja presión de la enfriadora',
            due: 'fri',
            impact: 'SLA de alta prioridad incumplido',
          },
          {
            site: 'Northgate Mall',
            item: 'Baja presión de agua en los aseos',
            due: 'fri',
            impact: 'Las quejas de los inquilinos siguen aumentando',
          },
        ],
      },
    ],
    fieldService: [
      {
        kind: 'due',
        title: 'Planifique las visitas de la semana según lo que vence',
        question:
          '¿Qué trabajos de campo vencen antes del fin de semana, y qué sitios se ven afectados si los técnicos no llegan?',
        source: 'Fleet · Agendas de técnicos y trabajos abiertos',
        answer:
          '6 trabajos de campo vencen antes del sábado. Si no se hacen, 3 sitios se ven afectados:',
        rows: [
          {
            site: 'Westport DC',
            item: 'Mantenimiento hidráulico de rampa niveladora',
            due: 'thu',
            impact: 'Se cierran dos muelles de carga',
          },
          {
            site: 'Northgate Mall',
            item: 'Inspección de seguridad de la escalera mecánica',
            due: 'fri',
            impact: 'La escalera mecánica E-1 debe pararse',
          },
          {
            site: 'Bayview Hotel',
            item: 'Limpieza de la extracción de cocina',
            due: 'fri',
            impact: 'La cocina no supera la inspección contra incendios',
          },
        ],
      },
    ],
    tenants: [
      {
        kind: 'kpi',
        title: 'Vea cómo afectan las solicitudes de inquilinos a los ingresos',
        question:
          '¿Cuántas solicitudes de inquilinos cerramos dentro del objetivo el mes pasado, y qué parte de los gastos de servicio costaron?',
        source:
          'Fleet · Solicitudes de inquilinos, gastos de servicio y órdenes de trabajo · 6 sitios',
        answer:
          'El 92 % de las solicitudes de inquilinos se cerraron dentro del objetivo el mes pasado, con un coste del 3,4 % de los gastos de servicio.',
        stats: [
          {
            label: 'Solicitudes de inquilinos',
            value: '846',
            note: 'En 6 sitios',
          },
          {
            label: 'Cerradas dentro del objetivo',
            value: '778',
            note: 'Dentro de los tiempos de respuesta acordados',
          },
          {
            label: 'Coste de las solicitudes',
            value: '$41.300',
            note: 'Mano de obra y piezas',
          },
          {
            label: 'Peso en gastos de servicio',
            value: '3,4 %',
            note: 'Coste ÷ gastos de servicio',
          },
        ],
      },
    ],
    facilityManagement: [
      {
        kind: 'repair',
        title: 'Deje de pagar por reparar lo que debería sustituir',
        question:
          '¿Qué activos de los sitios de nuestros clientes nos cuesta más seguir reparando?',
        source: 'Fleet · Órdenes de trabajo + costes de activos, últimos 90 días',
        answer:
          'Tres activos suman el 60 % del gasto en reparaciones de sus contratos este trimestre. La enfriadora de Tower B es la que hay que sustituir:',
        rows: [
          {
            name: 'Enfriadora CH-1',
            site: 'Tower B',
            count: 7,
            cost: '$19,800',
            replace: true,
          },
          {
            name: 'Ascensor L1',
            site: 'Harbour Point',
            count: 4,
            cost: '$8,400',
            replace: false,
          },
          {
            name: 'Bomba contra incendios FP-2',
            site: 'Westport DC',
            count: 3,
            cost: '$4,900',
            replace: false,
          },
        ],
        phone: {
          question: '¿Recomendamos al cliente sustituir la enfriadora de Tower B?',
          source: 'Fleet · Historial del activo CH-1',
          repairs: '$38,200',
          quote: '$64,000',
          progress: 60,
          reason:
            'Las reparaciones superarán el coste de sustitución en unos 5 meses. Recomendar la sustitución protege su SLA en este contrato.',
        },
      },
      {
        kind: 'due',
        title: 'Mantenga cada contrato al día hasta el fin de semana',
        question:
          '¿Qué tareas contractuales vencen antes del fin de semana, y qué clientes se ven afectados si se retrasan?',
        source: 'Fleet · Planes contractuales y SLA',
        answer:
          '5 tareas contractuales vencen antes del sábado. Si se retrasan, 3 clientes se ven afectados:',
        rows: [
          {
            site: 'Tower B',
            item: 'Prueba de carga mensual del generador',
            due: 'fri',
            impact: 'KPI del contrato incumplido este mes',
          },
          {
            site: 'Harbour Point',
            item: 'Mantenimiento trimestral del ascensor',
            due: 'thu',
            impact: 'El informe al cliente muestra una tarea vencida',
          },
          {
            site: 'Westport DC',
            item: 'Prueba semanal de la alarma de incendios',
            due: 'fri',
            impact: 'El registro de pruebas para la aseguradora queda incompleto',
          },
        ],
      },
    ],
    retail: [
      {
        kind: 'due',
        title: 'Prepare cada centro comercial para la afluencia del fin de semana',
        question:
          '¿Qué tareas hay que hacer antes del fin de semana, y qué centros se ven afectados si se retrasan?',
        source: 'Fleet · Plan de mantenimiento de centros y flota de robots',
        answer: '4 tareas vencen antes del sábado. Si se retrasan, 3 centros se ven afectados:',
        rows: [
          {
            site: 'Northgate Mall',
            item: 'Mantenimiento de 2 robots fregadores',
            due: 'fri',
            impact: 'Se detiene la limpieza nocturna de suelos',
          },
          {
            site: 'Eastfield Centre',
            item: 'Revisión de seguridad de la escalera mecánica E-3',
            due: 'thu',
            impact: 'La escalera principal cierra el sábado',
          },
          {
            site: 'Harbour Walk',
            item: 'Limpieza del separador de grasas de la zona de restauración',
            due: 'fri',
            impact: 'Las cocinas de la zona de restauración no pueden abrir',
          },
        ],
      },
      {
        kind: 'repair',
        title: 'Deje de pagar por reparar lo que debería sustituir',
        question: '¿Qué activos de nuestros centros comerciales nos cuesta más seguir reparando?',
        source: 'Fleet · Órdenes de trabajo + costes de activos, últimos 90 días',
        answer:
          'Tres activos suman el 63 % del gasto en reparaciones este trimestre. La escalera mecánica E-1 de Northgate es la que hay que sustituir:',
        rows: [
          {
            name: 'Escalera mecánica E-1',
            site: 'Northgate Mall',
            count: 7,
            cost: '$21,600',
            replace: true,
          },
          {
            name: 'Barrera de aparcamiento B-2',
            site: 'Eastfield Centre',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: 'Climatizadora de la zona de restauración AHU-2',
            site: 'Harbour Walk',
            count: 3,
            cost: '$5,800',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos la escalera mecánica E-1 de Northgate?',
          source: 'Fleet · Historial del activo E-1',
          repairs: '$41,500',
          quote: '$96,000',
          progress: 43,
          reason:
            'E-1 cerró 7 veces este trimestre en fin de semana, sus días de más afluencia. Cada cierre aleja a los compradores de la planta superior.',
        },
      },
    ],
    hospitality: [
      {
        kind: 'kpi',
        title: 'Vea cuánto cuesta el mantenimiento por habitación ocupada',
        question:
          'Con la ocupación de este mes, ¿cuánto nos cuesta el mantenimiento por habitación ocupada en el Bayview Hotel?',
        source: 'Fleet · Ocupación, ingresos y mantenimiento · Bayview Hotel',
        answer:
          'Con un 81 % de ocupación, el mantenimiento cuesta $9,40 por noche ocupada, el 4,6 % de los ingresos por habitaciones.',
        stats: [
          {
            label: 'Ocupación',
            value: '81 %',
            note: '7.290 noches vendidas',
          },
          {
            label: 'Ingresos por habitaciones',
            value: '$1,49M',
            note: 'Este mes',
          },
          {
            label: 'Mantenimiento',
            value: '$68.500',
            note: 'Programado y correctivo',
          },
          {
            label: 'Por habitación ocupada',
            value: '$9,40',
            note: '4,6 % de los ingresos por habitaciones',
          },
        ],
      },
      {
        kind: 'due',
        title: 'Tenga cada habitación lista para las llegadas del fin de semana',
        question:
          '¿Qué habitaciones e instalaciones hay que reparar antes del fin de semana, y qué pasa si no están listas?',
        source: 'Fleet · Estado de habitaciones, órdenes de trabajo y flota de robots',
        answer:
          'Hay 4 incidencias que resolver antes del sábado. Si no, 3 hoteles se ven afectados:',
        rows: [
          {
            site: 'Bayview Hotel',
            item: '12 habitaciones con averías de aire acondicionado',
            due: 'fri',
            impact: 'Las habitaciones no se pueden vender para el fin de semana',
          },
          {
            site: 'Harbour Point Suites',
            item: 'Mantenimiento del robot de reparto',
            due: 'thu',
            impact: 'El servicio de habitaciones vuelve al personal',
          },
          {
            site: 'Marina Resort',
            item: 'Reparación de la bomba de la piscina',
            due: 'fri',
            impact: 'La piscina cierra el fin de semana',
          },
        ],
      },
    ],
    healthcareEducation: [
      {
        kind: 'due',
        title: 'Mantenga los espacios críticos en cumplimiento hasta el fin de semana',
        question:
          '¿Qué revisiones críticas vencen antes del fin de semana en nuestros hospitales y campus?',
        source: 'Fleet · Plan de cumplimiento y órdenes de trabajo',
        answer:
          '4 revisiones críticas vencen antes del sábado. Si no se hacen, 3 sitios se ven afectados:',
        rows: [
          {
            site: 'St. Mary’s Hospital',
            item: 'Revisión de la ventilación de quirófanos',
            due: 'fri',
            impact: 'Se cierran dos quirófanos',
          },
          {
            site: 'Westlake Campus',
            item: 'Prueba semanal de la alarma de incendios',
            due: 'thu',
            impact: 'Las residencias de estudiantes no superan la inspección contra incendios',
          },
          {
            site: 'Riverside Clinic',
            item: 'Control de presión de gases medicinales',
            due: 'fri',
            impact: 'Se aplazan los procedimientos ambulatorios',
          },
        ],
      },
      {
        kind: 'repair',
        title: 'Deje de pagar por reparar lo que debería sustituir',
        question: '¿Qué activos de nuestros hospitales y campus nos cuesta más seguir reparando?',
        source: 'Fleet · Órdenes de trabajo + costes de activos, últimos 90 días',
        answer:
          'Tres activos suman el 59 % del gasto en reparaciones este trimestre. La caldera de vapor de St. Mary’s es la que hay que sustituir:',
        rows: [
          {
            name: 'Caldera de vapor SB-1',
            site: 'St. Mary’s Hospital',
            count: 6,
            cost: '$24,300',
            replace: true,
          },
          {
            name: 'Ascensor L3',
            site: 'Westlake Campus',
            count: 4,
            cost: '$7,600',
            replace: false,
          },
          {
            name: 'Enfriadora CH-1',
            site: 'Riverside Clinic',
            count: 3,
            cost: '$6,900',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos la caldera de vapor de St. Mary’s?',
          source: 'Fleet · Historial del activo SB-1',
          repairs: '$48,900',
          quote: '$85,000',
          progress: 58,
          reason:
            'La caldera abastece la esterilización y la calefacción. 6 averías en 90 días, y cada una retrasa la programación quirúrgica.',
        },
      },
    ],
    logistics: [
      {
        kind: 'due',
        title: 'Mantenga cada muelle en marcha hasta el fin de semana',
        question:
          '¿Qué equipos necesitan mantenimiento antes del fin de semana, y qué almacenes se ven afectados si no se hace?',
        source: 'Fleet · Equipos de almacén y plan de mantenimiento',
        answer:
          '5 equipos necesitan mantenimiento antes del sábado. Si no se hace, 3 sitios se ven afectados:',
        rows: [
          {
            site: 'Westport DC',
            item: '3 rampas niveladoras',
            due: 'fri',
            impact: 'Se cierran tres muelles de carga',
          },
          {
            site: 'Eastgate Hub',
            item: 'Puerta rápida, muelle 4',
            due: 'thu',
            impact: 'La cámara frigorífica pierde temperatura',
          },
          {
            site: 'Northside Warehouse',
            item: 'Prueba de caudal de rociadores',
            due: 'fri',
            impact: 'El registro de pruebas para la aseguradora queda incompleto',
          },
        ],
      },
    ],
    hvacLifts: [
      {
        kind: 'repair',
        title: 'Deje de pagar por reparar lo que debería sustituir',
        question: '¿Qué ascensores y equipos de climatización nos cuesta más seguir reparando?',
        source: 'Fleet · Órdenes de trabajo de ascensores y climatización, últimos 90 días',
        answer:
          'Tres equipos suman el 64 % del gasto en reparaciones este trimestre. El ascensor L2 de Tower B es el que hay que modernizar:',
        rows: [
          {
            name: 'Ascensor L2',
            site: 'Tower B',
            count: 8,
            cost: '$26,400',
            replace: true,
          },
          {
            name: 'Enfriadora CH-2',
            site: 'Harbour Point',
            count: 4,
            cost: '$9,100',
            replace: false,
          },
          {
            name: 'Escalera mecánica E-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$5,700',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o modernizamos el ascensor L2 de Tower B?',
          source: 'Fleet · Historial del activo L2',
          repairs: '$52,800',
          quote: '$140,000',
          progress: 38,
          reason:
            '8 averías en 90 días, y las piezas ya tienen plazos de entrega largos. Cada parada deja a las visitas de los inquilinos atrapadas en las plantas bajas.',
        },
      },
    ],
    dataCenters: [
      {
        kind: 'repair',
        title: 'Sustituya los activos críticos antes de que fallen',
        question: '¿Qué activos de refrigeración y energía nos cuesta más seguir reparando?',
        source: 'Fleet · Órdenes de trabajo de activos críticos, últimos 90 días',
        answer:
          'Tres activos suman el 62 % del gasto en reparaciones este trimestre. La unidad CRAC 4 es la que hay que sustituir:',
        rows: [
          {
            name: 'Unidad CRAC 4',
            site: 'DC-1 Data Hall B',
            count: 6,
            cost: '$15,800',
            replace: true,
          },
          {
            name: 'Módulo SAI U-2',
            site: 'DC-1 Data Hall A',
            count: 3,
            cost: '$7,400',
            replace: false,
          },
          {
            name: 'Generador G-3',
            site: 'DC-2',
            count: 2,
            cost: '$4,100',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos la unidad CRAC 4 de la Data Hall B?',
          source: 'Fleet · Historial del activo CRAC-4',
          repairs: '$31,600',
          quote: '$48,000',
          progress: 66,
          reason:
            '6 averías en 90 días. Cada una deja la refrigeración de la Hall B en N en lugar de N+1 hasta la reparación.',
        },
      },
    ],
    mep: [
      {
        kind: 'repair',
        title: 'Deje de pagar por reparar lo que debería sustituir',
        question:
          '¿Qué activos mecánicos, eléctricos y de fontanería nos cuesta más seguir reparando?',
        source: 'Fleet · Órdenes de trabajo MEP + costes de activos, últimos 90 días',
        answer:
          'Tres activos suman el 56 % del gasto en reparaciones MEP este trimestre. El grupo de presión de Harbour Point es el que hay que sustituir:',
        rows: [
          {
            name: 'Grupo de presión P-2',
            site: 'Harbour Point',
            count: 7,
            cost: '$13,200',
            replace: true,
          },
          {
            name: 'Cuadro general MSB-1',
            site: 'Tower B',
            count: 3,
            cost: '$6,800',
            replace: false,
          },
          {
            name: 'Calentador de agua C-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$4,400',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos el grupo de presión de Harbour Point?',
          source: 'Fleet · Historial del activo P-2',
          repairs: '$24,900',
          quote: '$38,000',
          progress: 66,
          reason:
            '7 avisos en 90 días por las mismas averías de sellos y control. Las plantas altas pierden presión de agua cada vez.',
        },
      },
    ],
    offices: [
      {
        kind: 'kpi',
        title: 'Vea lo que cuesta el mantenimiento frente a la renta de oficinas',
        question:
          'Con la ocupación actual, ¿qué porcentaje de la renta se lleva el mantenimiento en cada una de nuestras torres de oficinas?',
        source: 'Fleet · Arrendamiento, rentas y mantenimiento · 4 torres de oficinas',
        answer:
          'Con un 91 % de ocupación, el mantenimiento se lleva el 6,4 % de la renta de sus torres de oficinas. Tower B es la más alta, con un 7,9 %.',
        stats: [
          {
            label: 'Ocupación',
            value: '91 %',
            note: '38 de 42 plantas arrendadas',
          },
          {
            label: 'Renta mensual',
            value: '$2,3M',
            note: 'Rentas y gastos de servicio',
          },
          {
            label: 'Mantenimiento',
            value: '$147.000',
            note: 'Programado y correctivo',
          },
          {
            label: 'Peso en la renta',
            value: '6,4 %',
            note: 'Mantenimiento ÷ renta',
          },
        ],
      },
      {
        kind: 'due',
        title: 'Mantenga cada torre en marcha hasta el fin de semana',
        question:
          '¿Qué robots y sistemas necesitan mantenimiento antes del fin de semana, y qué torres se ven afectadas si no lo reciben?',
        source: 'Fleet · Sistemas del edificio y flota de robots',
        answer:
          '4 elementos necesitan mantenimiento antes del sábado. Si no se hace, 3 torres se ven afectadas:',
        rows: [
          {
            site: 'Tower B',
            item: 'Robot de vigilancia',
            due: 'thu',
            impact: 'La ronda del fin de semana queda sin cubrir',
          },
          {
            site: 'Harbour Point',
            item: 'Controlador de tornos del vestíbulo',
            due: 'fri',
            impact: 'El acceso del fin de semana vuelve a controles manuales',
          },
          {
            site: 'Riverside Plaza',
            item: 'Cambio de filtros de la climatizadora de cubierta',
            due: 'fri',
            impact: 'La calidad del aire baja del estándar del contrato',
          },
        ],
      },
    ],
    industrial: [
      {
        kind: 'repair',
        title: 'Deje de pagar por reparar lo que debería sustituir',
        question: '¿Qué equipos de planta nos cuesta más seguir reparando?',
        source: 'Fleet · Órdenes de trabajo de planta + costes de activos, últimos 90 días',
        answer:
          'Tres activos suman el 65 % del gasto en reparaciones este trimestre. El compresor de aire AC-2 es el que hay que sustituir:',
        rows: [
          {
            name: 'Compresor de aire AC-2',
            site: 'Plant 1',
            count: 8,
            cost: '$17,300',
            replace: true,
          },
          {
            name: 'Puente grúa OC-1',
            site: 'Plant 2',
            count: 4,
            cost: '$8,800',
            replace: false,
          },
          {
            name: 'Torre de refrigeración CT-1',
            site: 'Plant 1',
            count: 3,
            cost: '$5,200',
            replace: false,
          },
        ],
        phone: {
          question: '¿Reparamos o sustituimos el compresor de aire AC-2?',
          source: 'Fleet · Historial del activo AC-2',
          repairs: '$33,900',
          quote: '$52,000',
          progress: 65,
          reason:
            '8 averías en 90 días, cada una parando la línea 3 unas 5 horas. La sustitución se paga con la producción que deja de perderse.',
        },
      },
      {
        kind: 'due',
        title: 'Mantenga cada línea en marcha hasta el turno del fin de semana',
        question:
          '¿Qué equipos necesitan mantenimiento antes del turno del fin de semana, y qué líneas se paran si no se hace?',
        source: 'Fleet · Equipos de planta y plan de mantenimiento',
        answer:
          '4 tareas de mantenimiento vencen antes del sábado. Si se retrasan, 3 líneas se ven afectadas:',
        rows: [
          {
            site: 'Plant 1',
            item: 'Inspección del accionamiento del transportador, línea 3',
            due: 'thu',
            impact: 'La línea 3 se para en el turno del fin de semana',
          },
          {
            site: 'Plant 2',
            item: 'Prueba de carga del puente grúa',
            due: 'fri',
            impact: 'Se suspenden las elevaciones pesadas',
          },
          {
            site: 'Plant 1',
            item: 'Cambio de filtros de la aspiración de polvo',
            due: 'fri',
            impact: 'Las celdas de corte superan los límites de calidad del aire',
          },
        ],
      },
    ],
  },
}
