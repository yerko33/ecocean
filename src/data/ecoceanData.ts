export type ProjectCategory = 'Todos' | 'Colegios' | 'Humedales' | 'Reciclaje' | 'Eventos';

export type InstitutionType =
  | 'Colegio / Jardín'
  | 'Municipalidad'
  | 'Empresa RSE'
  | 'Fondo / ONG'
  | 'Comunidad';

export interface ImpactMetric {
  id: string;
  defaultValue: string;
  label: string;
  unitHint: string;
  helperText: string;
}

export interface ActionLine {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  audience: string;
  filterTarget: Exclude<ProjectCategory, 'Todos'>;
}

export interface ProjectItem {
  id: string;
  title: string;
  primaryCategory: Exclude<ProjectCategory, 'Todos'>;
  categories: Exclude<ProjectCategory, 'Todos'>[];
  location: string;
  year: string;
  image: string;
  imageAlt: string;
  summary: string;
  methodology: string;
  partners: string;
  reachLabel: string;
  highlights: string[];
}

export interface CollaborationPillar {
  id: string;
  institutionType: InstitutionType;
  kicker: string;
  title: string;
  summary: string;
  mechanisms: string[];
  ctaLabel: string;
}

export interface LocalEventItem {
  id: string;
  dateLabel: string;
  isoDate: string;
  comuna: string;
  category: string;
  title: string;
  venue: string;
  description: string;
  accessLabel: string;
  institutionContext: InstitutionType;
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DynamicInstitutionConfig {
  helperTitle: string;
  helperDescription: string;
  suggestedSubjectLabel: string;
  suggestedSubjectOptions: string[];
  secondaryFieldLabel: string;
  secondaryFieldPlaceholder: string;
  messagePlaceholder: string;
}

export const PARTNER_MARQUEE_ITEMS: string[] = [
  'Escuelas Rurales y Urbanas de Chiloé',
  'Jardines Infantiles',
  'Municipalidades del Archipiélago',
  'Fondo de Protección Ambiental (FPA)',
  'FNDR 8% Gobierno Regional',
  'Certificación Ambiental SNCAE',
  'Programas Corporativos RSE',
  'Organizaciones Comunitarias',
];

export const FAN_GALLERY_PHOTOS = [
  {
    src: '/src/assets/images/project_exploradores_humedal_1795923212858.jpg',
    alt: 'Estudiantes explorando humedal costero en Chiloé',
    rotateClass: '-rotate-6 lg:-rotate-[10deg]',
  },
  {
    src: '/src/assets/images/project_mural_tapas_1795923211638.jpg',
    alt: 'Mural comunitario con tapas plásticas recicladas',
    rotateClass: 'rotate-3 lg:rotate-[8deg] z-10',
  },
  {
    src: '/src/assets/images/hero_chiloe_wetland_1795923212476.jpg',
    alt: 'Humedal costero y mar interior de Chiloé al amanecer',
    rotateClass: '-rotate-6 lg:-rotate-[13deg] z-[5]',
  },
  {
    src: '/src/assets/images/project_festival_titeres_1795923212628.jpg',
    alt: 'Festival de Títeres Mágico Chiloé en plaza pública',
    rotateClass: 'rotate-6 lg:rotate-[10deg]',
  },
  {
    src: '/src/assets/images/about_team_chiloe_1795923213524.jpg',
    alt: 'Equipo y voluntarios clasificando plásticos costeros',
    rotateClass: '-rotate-3 lg:-rotate-[10deg] z-[5]',
  },
];

export const CHILOE_COMUNAS: string[] = [
  'Ancud',
  'Castro',
  'Chonchi',
  'Curaco de Vélez',
  'Dalcahue',
  'Puqueldón',
  'Queilen',
  'Quellón',
  'Quemchi',
  'Quinchao',
  'Otra comuna (Región de Los Lagos)',
  'Nivel regional / nacional',
];

export const INITIAL_IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'escuelas',
    defaultValue: '+XX',
    label: 'Escuelas y jardines alcanzados en Chiloé',
    unitHint: 'Establecimientos urbanos y rurales',
    helperText: 'Dato editable para actualizar con nómina oficial de establecimientos.',
  },
  {
    id: 'estudiantes',
    defaultValue: '+XX',
    label: 'Niños y jóvenes capacitados',
    unitHint: 'Educación parvularia, básica y media',
    helperText: 'Dato editable según registro anual de participantes.',
  },
  {
    id: 'humedales',
    defaultValue: '+XX',
    label: 'Talleres y jornadas en humedales',
    unitHint: 'Salidas pedagógicas y monitoreo comunitario',
    helperText: 'Dato editable según bitácora de terreno.',
  },
  {
    id: 'reciclaje',
    defaultValue: '+XX kg',
    label: 'Material reciclado en acción comunitaria',
    unitHint: 'Tapas plásticas, residuos costeros y valorización',
    helperText: 'Dato editable según pesaje acumulado en campañas y murales.',
  },
];

export const ACTION_LINES: ActionLine[] = [
  {
    number: '01',
    id: 'educacion-colegios',
    title: 'Educación Ambiental en Colegios',
    subtitle: 'Pedagogía territorial para el aula y el entorno escolar',
    description:
      'Diseñamos y ejecutamos talleres prácticos y lúdicos adaptados al currículum escolar para jardines infantiles, escuelas rurales y liceos del archipiélago.',
    deliverables: [
      'Ciclos modulares sobre océano, aves playeras y residuos',
      'Material didáctico adaptado al ecosistema insular de Chiloé',
      'Certificación de participación y respaldo para sellos ambientales (SNCAE)',
    ],
    audience: 'Establecimientos educacionales, DAEM y SLEP Chiloé',
    filterTarget: 'Colegios',
  },
  {
    number: '02',
    id: 'conservacion-humedales',
    title: 'Conservación de Humedales',
    subtitle: 'Salidas educativas y programa "Exploradores del Humedal"',
    description:
      'Promovemos el conocimiento y resguardo de humedales costeros y turberas mediante recorridos interpretativos, avistamiento responsable y ciencia ciudadana escolar.',
    deliverables: [
      'Salidas guiadas con guías de campo y binoculares',
      'Identificación de avifauna migratoria y flora nativa',
      'Jornadas de limpieza preventiva y sensibilización vecinal',
    ],
    audience: 'Escuelas, juntas de vecinos y direcciones de medio ambiente',
    filterTarget: 'Humedales',
  },
  {
    number: '03',
    id: 'reciclaje-arte',
    title: 'Reciclaje y Arte Comunitario',
    subtitle: 'Murales con tapas recicladas y cultura de reutilización',
    description:
      'Transformamos residuos plásticos recolectados por las propias comunidades en obras colectivas que permanecen en escuelas, sedes sociales y espacios públicos.',
    deliverables: [
      'Campañas escolares de acopio, lavado y clasificación por color',
      'Diseño participativo e instalación de murales ecológicos',
      'Talleres de economía circular y reducción de plásticos de un solo uso',
    ],
    audience: 'Comunidades escolares, organizaciones vecinales y municipios',
    filterTarget: 'Reciclaje',
  },
  {
    number: '04',
    id: 'gestion-cultural-rse',
    title: 'Gestión Cultural, Alianzas y RSE',
    subtitle: 'Ferias locales, festivales y programas a medida',
    description:
      'Articulamos cultura y conciencia ambiental a través de encuentros abiertos como el "Festival de Títeres Mágico Chiloé" y programas trazables para empresas y municipios.',
    deliverables: [
      'Producción de ferias ambientales y funciones de teatro de títeres',
      'Co-ejecución de fondos públicos (FPA, FNDR) con rendición técnica',
      'Programas RSE y jornadas de voluntariado corporativo en terreno',
    ],
    audience: 'Municipalidades, empresas privadas y fondos concursables',
    filterTarget: 'Eventos',
  },
];

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Colegios',
  'Humedales',
  'Reciclaje',
  'Eventos',
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'exploradores-del-humedal',
    title: 'Exploradores del Humedal',
    primaryCategory: 'Humedales',
    categories: ['Humedales', 'Colegios'],
    location: 'Humedales costeros de Chiloé',
    year: 'Programa Permanente',
    image: '/src/assets/images/project_exploradores_humedal_1795923212858.jpg',
    imageAlt:
      'Estudiantes y educadora ambiental observando aves y flora nativa desde una pasarela de madera en un humedal de Chiloé',
    summary:
      'Salidas educativas en terreno para que estudiantes reconozcan el valor ecológico de los humedales costeros, su rol frente al cambio climático y la biodiversidad de aves residentes y migratorias.',
    methodology:
      'Recorridos interpretativos en grupos acotados con bitácora de observación, uso de binoculares y cierre reflexivo en aula sobre protección de bordes costeros.',
    partners: 'Establecimientos educacionales municipales, subvencionados y comunidades locales',
    reachLabel: 'Educación básica y media · Terreno',
    highlights: [
      'Guía práctica de avifauna y flora de humedales de Chiloé',
      'Protocolo de visita de bajo impacto en ecosistemas frágiles',
      'Informe pedagógico y registro fotográfico para el establecimiento',
    ],
  },
  {
    id: 'murales-tapas-recicladas',
    title: 'Murales con Tapas Recicladas',
    primaryCategory: 'Reciclaje',
    categories: ['Reciclaje', 'Colegios'],
    location: 'Escuelas rurales y urbanas de Chiloé',
    year: 'Iniciativa Territorial',
    image: '/src/assets/images/project_mural_tapas_1795923211638.jpg',
    imageAlt:
      'Mural comunitario confeccionado con miles de tapas plásticas recicladas representando fauna marina en un muro escolar de Chiloé',
    summary:
      'Procesos comunitarios de recolección, separación y creación artística donde miles de tapas plásticas se convierten en murales inspirados en ballenas, aves marinas y patrimonio insular.',
    methodology:
      'Activación previa de puntos de acopio escolar, clasificación cromática junto a familias y jornadas abiertas de montaje asistido en fachadas comunitarias.',
    partners: 'Centros de padres, escuelas básicas, municipios y colaboradores locales',
    reachLabel: 'Economía circular · Arte público',
    highlights: [
      'Trazabilidad del volumen de plástico recuperado en cada jornada',
      'Involucramiento intergeneracional de estudiantes, docentes y apoderados',
      'Obra permanente que refuerza la identidad marina del establecimiento',
    ],
  },
  {
    id: 'festival-titeres-magico-chiloe',
    title: 'Festival de Títeres Mágico Chiloé',
    primaryCategory: 'Eventos',
    categories: ['Eventos', 'Colegios'],
    location: 'Plazas y espacios culturales del archipiélago',
    year: 'Gestión Cultural',
    image: '/src/assets/images/project_festival_titeres_1795923212628.jpg',
    imageAlt:
      'Escenario de teatro de títeres al aire libre en plaza costera de Chiloé con familias y niños presenciando historias del mar',
    summary:
      'Encuentro cultural familiar que une artes escénicas, relatos del mar interior y educación socioambiental mediante funciones gratuitas de títeres para infancias y familias.',
    methodology:
      'Programación itinerante en espacios abiertos y establecimientos escolares, acompañada de mediación cultural y talleres breves de creación con materiales reutilizados.',
    partners: 'Municipalidades, agrupaciones culturales locales y auspicios RSE',
    reachLabel: 'Acceso cultural gratuito · Familias',
    highlights: [
      'Contenidos escénicos centrados en el cuidado del mar y fauna chilota',
      'Convocatoria abierta en espacios públicos y escuelas de sectores rurales',
      'Articulación con ferias de emprendedores y artesanos locales',
    ],
  },
  {
    id: 'jornadas-parque-municipal-escuelas',
    title: 'Jornadas en Parque Municipal y Escuelas',
    primaryCategory: 'Colegios',
    categories: ['Colegios', 'Humedales', 'Eventos'],
    location: 'Parques municipales y recintos escolares',
    year: 'Alianzas Locales',
    image: '/src/assets/images/project_parque_escuelas_1795923212906.jpg',
    imageAlt:
      'Estudiantes y educadores realizando plantación de flora nativa y educación ambiental en un parque municipal de Chiloé',
    summary:
      'Activaciones territoriales en parques municipales y patios escolares que integran reforestación con especies nativas, estaciones educativas y ferias ambientales comunitarias.',
    methodology:
      'Circuitos educativos por estaciones temáticas (suelo, bosque siempreverde, humedales y residuos), coordinados con equipos municipales y docentes.',
    partners: 'Direcciones municipales de medio ambiente, DAEM y establecimientos educacionales',
    reachLabel: 'Alianza público-comunitaria · Chiloé',
    highlights: [
      'Integración de saberes locales con educación ambiental práctica',
      'Espacios de vinculación directa entre municipio, escuelas y vecindario',
      'Sistematización de asistencia y resultados para rendición institucional',
    ],
  },
];

export const COLLABORATION_PILLARS: CollaborationPillar[] = [
  {
    id: 'colegios',
    institutionType: 'Colegio / Jardín',
    kicker: 'Establecimientos Educacionales',
    title: 'Contratación de talleres escolares y salidas educativas',
    summary:
      'Implementamos módulos educativos en aula o en terreno con enfoque pedagógico, materiales incluidos y respaldo documental para su proyecto educativo o certificación ambiental.',
    mechanisms: [
      'Talleres unitarios o ciclos semestrales para párvulos, básica y media',
      'Salidas guiadas "Exploradores del Humedal" con guía especializada',
      'Proyectos participativos de muralismo con tapas recicladas en su escuela',
    ],
    ctaLabel: 'Cotizar taller escolar',
  },
  {
    id: 'municipios',
    institutionType: 'Municipalidad',
    kicker: 'Gobiernos Locales y Fondos Públicos',
    title: 'Co-ejecución de programas FPA, FNDR e iniciativas comunales',
    summary:
      'Colaboramos como equipo ejecutor o contraparte técnica en proyectos financiados por fondos públicos, ordenanzas ambientales, ferias comunales y escuelas municipales.',
    mechanisms: [
      'Formulación y ejecución de talleres en proyectos FPA y FNDR 8%',
      'Activaciones ambientales en parques municipales, plazas y ferias locales',
      'Informes de gestión, listas de asistencia y registro verificable en terreno',
    ],
    ctaLabel: 'Proponer alianza municipal',
  },
  {
    id: 'empresas',
    institutionType: 'Empresa RSE',
    kicker: 'Empresas y Responsabilidad Social',
    title: 'Auspicios territoriales y voluntariado corporativo RSE',
    summary:
      'Diseñamos programas de vinculación con el medio en Chiloé con impacto medible en escuelas, limpieza costera y cultura comunitaria, evitando acciones aisladas sin arraigo local.',
    mechanisms: [
      'Auspicio de festivales culturales, murales comunitarios o becas escolares',
      'Jornadas organizadas de voluntariado corporativo en bordes costeros y parques',
      'Reporte final de impacto territorial con trazabilidad fotográfica y métricas',
    ],
    ctaLabel: 'Diseñar programa RSE',
  },
];

export const LOCAL_EVENTS: LocalEventItem[] = [
  {
    id: 'evento-humedales-primavera',
    dateLabel: 'Sábado 05 de diciembre · 10:00 h',
    isoDate: '2026-12-05',
    comuna: 'Castro / Humedal de Putemún',
    category: 'Salida Educativa Abierta',
    title: 'Jornada Comunitaria "Exploradores del Humedal" y Avistamiento de Aves',
    venue: 'Sector costero Putemún (punto de encuentro informado al inscribirse)',
    description:
      'Recorrido guiado junto a familias y docentes para reconocer aves playeras migratorias, flora de marisma y buenas prácticas de resguardo costero.',
    accessLabel: 'Inscripción previa · Cupos limitados',
    institutionContext: 'Comunidad',
    image: '/src/assets/images/project_exploradores_humedal_1795923212858.jpg',
    imageAlt: 'Recorrido educativo de Exploradores del Humedal en Chiloé',
  },
  {
    id: 'evento-mural-reciclaje',
    dateLabel: 'Viernes 11 de diciembre · 14:30 h',
    isoDate: '2026-12-11',
    comuna: 'Ancud / Escuela Rural',
    category: 'Reciclaje y Arte Comunitario',
    title: 'Taller Abierto de Clasificación y Montaje: Mural de Tapas Recicladas',
    venue: 'Patio cubierto establecimiento colaborador en Ancud',
    description:
      'Jornada participativa de cierre anual donde estudiantes, apoderados y voluntarios instalan el mural marino confeccionado con tapas acopiadas durante el semestre.',
    accessLabel: 'Abierto a comunidad escolar y voluntariado',
    institutionContext: 'Colegio / Jardín',
    image: '/src/assets/images/project_mural_tapas_1795923211638.jpg',
    imageAlt: 'Montaje comunitario de mural ecológico con tapas recicladas en Ancud',
  },
  {
    id: 'evento-festival-titeres',
    dateLabel: 'Domingo 20 de diciembre · 16:00 h',
    isoDate: '2026-12-20',
    comuna: 'Dalcahue / Costanera y Plaza',
    category: 'Gestión Cultural y Feria Local',
    title: 'Función Itinerante: Festival de Títeres Mágico Chiloé y Feria Ecoeducativa',
    venue: 'Plaza pública y paseo costero de Dalcahue',
    description:
      'Presentación familiar de teatro de títeres sobre el cuidado del mar interior, acompañada de stands informativos sobre humedales y reducción de plásticos.',
    accessLabel: 'Acceso liberado · Todo público',
    institutionContext: 'Municipalidad',
    image: '/src/assets/images/project_festival_titeres_1795923212628.jpg',
    imageAlt: 'Función familiar del Festival de Títeres Mágico Chiloé en plaza costera',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-colegios',
    question: '¿Cómo pueden contratar talleres los colegios, jardines o DAEM?',
    answer:
      'Emitimos propuestas pedagógicas formales y cotizaciones adaptadas al nivel educativo (párvulos, básica o media). Podemos operar por jornada puntual o ciclo semestral, entregando material didáctico, registro de asistencia y respaldo para certificación ambiental SNCAE.',
  },
  {
    id: 'faq-fondos',
    question: '¿Ecocean Chile participa como co-ejecutor en fondos FPA o FNDR?',
    answer:
      'Sí. Colaboramos con municipalidades, juntas de vecinos y organizaciones sociales tanto en la formulación técnica del componente educativo-ambiental como en la ejecución en terreno de talleres, salidas a humedales, murales e informes de rendición.',
  },
  {
    id: 'faq-rse',
    question: '¿Qué incluyen los programas RSE y de voluntariado corporativo?',
    answer:
      'Diseñamos experiencias territoriales trazables en Chiloé: auspicio directo a escuelas rurales, financiamiento de murales con tapas recicladas, apoyo al Festival de Títeres Mágico Chiloé o jornadas organizadas de limpieza y educación costera con reporte final de impacto.',
  },
  {
    id: 'faq-murales',
    question: '¿Cómo funciona la campaña previa para los murales con tapas recicladas?',
    answer:
      'Acompañamos a la comunidad educativa o vecinal con una guía de acopio, limpieza y separación por color durante las semanas previas. Luego realizamos el diseño participativo y las jornadas guiadas de montaje junto a estudiantes, docentes y familias.',
  },
  {
    id: 'faq-territorio',
    question: '¿En qué comunas del Archipiélago de Chiloé trabajan?',
    answer:
      'Trabajamos en todo el archipiélago, incluyendo Ancud, Castro, Chonchi, Curaco de Vélez, Dalcahue, Puqueldón, Queilen, Quellón, Quemchi y Quinchao, adaptando la logística a escuelas urbanas, sectores rurales e islas.',
  },
];

export const INSTITUTION_FORM_CONFIGS: Record<InstitutionType, DynamicInstitutionConfig> = {
  'Colegio / Jardín': {
    helperTitle: 'Propuesta para Establecimientos Educacionales',
    helperDescription:
      'Indícanos el nivel educativo y la línea de taller que necesitas para enviarte una propuesta pedagógica y cotización formal.',
    suggestedSubjectLabel: 'Programa escolar de interés',
    suggestedSubjectOptions: [
      'Taller práctico de educación ambiental en aula',
      'Salida educativa "Exploradores del Humedal"',
      'Mural participativo con tapas recicladas',
      'Función escolar de títeres ambientales',
      'Plan anual de apoyo para certificación SNCAE',
    ],
    secondaryFieldLabel: 'Nivel educativo y N° aproximado de estudiantes',
    secondaryFieldPlaceholder: 'Ej. 4° a 6° básico, 65 estudiantes aprox.',
    messagePlaceholder:
      'Cuéntanos si cuentan con fechas tentativas, sector urbano/rural o si requieren factura vía DAEM / Ley SEP.',
  },
  Municipalidad: {
    helperTitle: 'Articulación Municipal y Fondos Públicos',
    helperDescription:
      'Coordinamos convenios, licitaciones ágiles, ferias comunales y co-ejecución técnica de proyectos FPA o FNDR en el territorio.',
    suggestedSubjectLabel: 'Modalidad de trabajo municipal',
    suggestedSubjectOptions: [
      'Co-ejecución de proyecto FPA o FNDR',
      'Ciclo de talleres en escuelas municipales (DAEM)',
      'Activación en Parque Municipal o feria ambiental',
      'Itinerancia cultural Festival de Títeres Mágico Chiloé',
      'Jornada comunal de reciclaje y limpieza costera',
    ],
    secondaryFieldLabel: 'Unidad o Departamento Municipal',
    secondaryFieldPlaceholder: 'Ej. Dirección de Medio Ambiente, Cultura, DIDECO o DAEM',
    messagePlaceholder:
      'Detalla los objetivos comunales, plazos estimados o si están en etapa de formulación o ejecución de fondos.',
  },
  'Empresa RSE': {
    helperTitle: 'Programas de Vinculación Territorial y RSE',
    helperDescription:
      'Diseñamos alianzas de alto impacto local en Chiloé con trazabilidad fotográfica, participación escolar y reporte de resultados.',
    suggestedSubjectLabel: 'Línea de alianza RSE de interés',
    suggestedSubjectOptions: [
      'Auspicio a escuelas rurales o salidas a humedales',
      'Jornada de voluntariado corporativo en terreno',
      'Financiamiento de mural comunitario con material reciclado',
      'Auspicio cultural Festival de Títeres Mágico Chiloé',
      'Programa anual de impacto socioambiental a medida',
    ],
    secondaryFieldLabel: 'Empresa / Área responsable y tamaño estimado de equipo',
    secondaryFieldPlaceholder: 'Ej. Área de Sostenibilidad, 20 colaboradores para voluntariado',
    messagePlaceholder:
      'Indícanos las comunas prioritarias de operación, presupuesto referencial o metas de sostenibilidad.',
  },
  'Fondo / ONG': {
    helperTitle: 'Alianzas Técnicas y Co-ejecución',
    helperDescription:
      'Sumamos capacidad territorial en Chiloé para ejecución educativa, vinculación comunitaria y seguimiento en terreno.',
    suggestedSubjectLabel: 'Tipo de colaboración o fondo',
    suggestedSubjectOptions: [
      'Co-ejecución Fondo de Protección Ambiental (FPA)',
      'Postulación conjunta FNDR / Subvención regional',
      'Alianza técnica con ONG o centro de investigación',
      'Componente educativo para proyecto de conservación',
    ],
    secondaryFieldLabel: 'Nombre del fondo o institución contraparte',
    secondaryFieldPlaceholder: 'Ej. FPA Ministerio del Medio Ambiente / Fundación aliada',
    messagePlaceholder:
      'Describe brevemente el alcance del proyecto, fechas de postulación o rol territorial requerido.',
  },
  Comunidad: {
    helperTitle: 'Organizaciones Sociales, Vecinales e Inscripciones',
    helperDescription:
      'Postula a tu junta de vecinos, agrupación local o inscríbete en nuestras jornadas abiertas y campañas de acopio en Chiloé.',
    suggestedSubjectLabel: 'Motivo de contacto comunitario',
    suggestedSubjectOptions: [
      'Inscripción a salida o actividad de la agenda local',
      'Solicitud de taller vecinal o en sede social',
      'Coordinación de acopio de tapas plásticas / reciclaje',
      'Voluntariado territorial en jornadas de Ecocean Chile',
    ],
    secondaryFieldLabel: 'Organización o sector territorial',
    secondaryFieldPlaceholder: 'Ej. Junta de Vecinos, agrupación cultural o participación individual',
    messagePlaceholder:
      'Comparte tu consulta, sector de Chiloé donde participan o la actividad de la agenda que te interesa.',
  },
};
