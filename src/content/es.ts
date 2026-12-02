import type { Content } from './types'

export const es: Content = {
  meta: {
    title: 'Roberto Zapata · Senior Frontend Engineer',
    description:
      'Ingeniero frontend senior con más de 8 años en React y TypeScript. Hoy en la plataforma Event Discovery de Ticketmaster, y cofundador de Doit, un coach de IA para deportistas de resistencia.',
    doitTitle: 'Caso de estudio de Doit · Roberto Zapata',
    doitDescription:
      'Cómo cofundé y construí Doit: una web de 46 páginas en Next.js, una app en React Native para iOS y Android, y un chat con coach de IA, sobre un solo backend en FastAPI.',
  },
  nav: {
    results: 'Resultados',
    doit: 'Doit',
    experience: 'Experiencia',
    toolkit: 'Herramientas',
    contact: 'Contacto',
    skip: 'Saltar al contenido',
    switchTo: 'English',
  },
  hero: {
    kicker: 'Roberto Zapata · Ingeniero Frontend Senior',
    cta: 'Escríbeme',
    secondary: 'Lee el caso de estudio de Doit',
    before: 'Ingeniero frontend. Listo para',
    marked: 'el día de la venta.',
    lede: 'Soy Roberto Zapata. Construyo interfaces en React y TypeScript para la plataforma Event Discovery de Ticketmaster, donde una venta grande trae a millones de fans al sitio al mismo tiempo. Fuera del trabajo cofundé Doit, un coach de IA para deportistas de resistencia, y con él entreno para triatlones.',
  },
  splits: {
    heading: 'Resultados',
    note: 'Cuatro cifras de los últimos cinco años, leídas como parciales de carrera.',
    items: [
      {
        label: 'Parcial 01',
        value: '−35%',
        title: 'Tiempo de carga en páginas de eventos de alto tráfico',
        detail: 'Ticketmaster · code splitting, rutas con carga diferida y optimización de renders',
      },
      {
        label: 'Parcial 02',
        value: '85%+',
        title: 'Cobertura de pruebas, con 30% menos incidentes en producción',
        detail: 'Ticketmaster · Jest, React Testing Library, Cypress, Playwright',
      },
      {
        label: 'Parcial 03',
        value: '−40%',
        title: 'Solicitudes al servidor tras mover la obtención de datos a RTK Query',
        detail: 'Ticketmaster · caché con Redux Toolkit',
      },
      {
        label: 'Parcial 04',
        value: '950+',
        title: 'Pruebas Jest detrás de la app móvil de Doit',
        detail: 'Doit · React Native y Expo, iOS y Android desde un solo código',
      },
    ],
  },
  doitTeaser: {
    eyebrow: 'Caso de estudio · dic 2025 a hoy',
    title: 'Doit, un coach de IA que lee tu reloj',
    body: 'Cofundador e ingeniero. Una web de 46 páginas en Next.js en producción, una app en React Native en beta y un solo backend en FastAPI para ambas.',
    cta: 'Leer el caso de estudio',
    shotAlt: 'Pantalla Hoy de Doit: el veredicto del día con readiness, HRV y sueño, junto a la sesión planificada',
  },
  building: {
    heading: 'También construyo',
    note: 'Aún sin terminar. Se muestra como está hoy.',
    items: [
      {
        name: 'iPROVA',
        tagline: 'Plataforma de operación para una firma de abogados',
        status: 'En construcción',
        period: 'Jul 2026 a hoy',
        role: 'Diseño e ingeniería',
        summary:
          'El sitio público, el área de clientes y el panel interno de una firma de abogados penalistas en Colombia, más un analizador con IA para acciones de tutela, que tienen plazos judiciales contados en horas y días.',
        points: [
          'Panel interno de casos, tareas por responsable y seguimiento de honorarios, con acceso por roles.',
          'Área de clientes donde cada cliente ingresa para seguir su caso y descargar los comprobantes de sus abonos en PDF.',
          'Analizador que lee el PDF de una tutela con la API de Claude, valida el resultado estructurado contra un esquema, calcula el plazo de respuesta en días hábiles de Colombia y redacta la contestación en Word para que el abogado la complete.',
          'Cada hito empieza como una especificación escrita y un registro de decisión de arquitectura, y entra por pull requests con CI.',
        ],
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Drizzle', 'Auth.js', 'Claude API', 'Vitest', 'Playwright'],
      },
    ],
  },
  experience: {
    heading: 'Experiencia',
    roles: [
      {
        company: 'Globant',
        title: 'Senior Frontend Developer',
        period: 'Abr 2021 a hoy',
        place: 'Remoto',
        summary: 'Asignado a marcas globales de entretenimiento, medios y retail, en remoto con equipos de Estados Unidos.',
        clients: [
          {
            client: 'Ticketmaster (Live Nation)',
            context: 'Event Discovery Platform · actual',
            stats: [
              { value: '−35%', label: 'tiempo de carga' },
              { value: '85%+', label: 'cobertura de pruebas' },
              { value: '−40%', label: 'solicitudes al servidor' },
            ],
            points: [
              'Aceleré las páginas de eventos de alto tráfico con code splitting, rutas con carga diferida, optimización de renders y caché de RTK Query, mejorando LCP y CLS.',
              'Armé las suites de pruebas: Jest y React Testing Library, Cypress para los flujos de compra y Playwright para regresión entre navegadores. Los incidentes en producción bajaron 30%.',
              'Construyo y mantengo más de 50 componentes reutilizables en TypeScript estricto, en un monorepo de npm workspaces con CI en GitHub Actions. También soy mentor de un ingeniero del equipo.',
              'Entregué los módulos de Face Value Resale y ofertas Platinum, los encabezados de Smart Queue y el tracking de ecommerce en GA4 para ventas internacionales.',
            ],
          },
          {
            client: 'Disney / ABC News',
            context: 'Smart TV Samsung Tizen',
            points: [
              'Lideré la migración de una app de Smart TV a React, TypeScript y Kepler, dentro de los límites de memoria y rendimiento del televisor.',
              'Diagnostiqué y corregí cuellos de botella de render y fugas de memoria reportados por el QA de Samsung Tizen.',
            ],
          },
          {
            client: 'L’Occitane NA y Palacio de Hierro',
            context: 'Salesforce B2C Commerce Cloud',
            stats: [{ value: '~12%', label: 'más conversión en L’Occitane NA' }],
            points: [
              'Refactoricé el checkout en componentes y añadí un módulo de productos sugeridos.',
              'Implementé correcciones de accesibilidad ADA y WCAG 2.1 AA en páginas de aterrizaje con HTML semántico y ARIA.',
            ],
          },
        ],
      },
      {
        company: 'INDRA',
        title: 'Frontend Developer',
        period: 'Dic 2020 a abr 2021',
        place: 'Remoto',
        line: 'Flujos de validación para más de 10 formularios financieros con React Hook Form y Yup, con 30% menos errores de ingreso. Migré más de 30 componentes de clase a Hooks y corregí más de 50 errores específicos de iOS.',
      },
      {
        company: 'Tecno.co',
        title: 'Frontend Developer',
        period: 'Feb 2020 a dic 2020',
        place: 'Colombia',
        line: 'Reconstruí la interfaz de más de 4 plataformas internas con Atomic Design, Angular y Bootstrap.',
      },
      {
        company: 'ASOPENESSA',
        title: 'Frontend Developer',
        period: 'Ene 2019 a feb 2020',
        place: 'Colombia',
        line: 'Refactoricé más de 20 componentes de clase a React Hooks y construí formularios reutilizables con Formik y Yup.',
      },
      {
        company: 'Droes',
        title: 'Junior Frontend Developer',
        period: 'Ene 2018 a dic 2018',
        place: 'Colombia',
        line: 'Construí más de 10 módulos de interfaz con React y Redux para tres sistemas internos de gestión.',
      },
    ],
  },
  toolkit: {
    heading: 'Herramientas',
    groups: [
      { name: 'Base', items: ['TypeScript', 'React', 'Next.js', 'Redux Toolkit', 'RTK Query', 'TanStack Query', 'React Hook Form', 'React Native', 'Expo', 'Node.js', 'Python'] },
      { name: 'Backend y datos', items: ['FastAPI', 'LangChain', 'PostgreSQL', 'Redis', 'Drizzle', 'Auth.js'] },
      { name: 'Pruebas', items: ['Jest', 'React Testing Library', 'Playwright', 'Cypress', 'Vitest', 'MSW'] },
      { name: 'Rendimiento y accesibilidad', items: ['Core Web Vitals', 'Code splitting', 'Carga diferida', 'WCAG 2.1 AA', 'HTML semántico', 'ARIA'] },
      { name: 'Estilos', items: ['CSS', 'Sass', 'Styled Components', 'Tailwind CSS', 'Chakra UI'] },
      { name: 'Entorno', items: ['GitHub Actions', 'npm workspaces', 'pnpm', 'Turborepo', 'Mapbox', 'GA4', 'Figma'] },
      { name: 'Desarrollo asistido por IA', items: ['Claude Code', 'Claude API', 'Cursor', 'Desarrollo guiado por specs', 'Model Context Protocol'] },
    ],
    certsHeading: 'Certificaciones',
    certsIssuer: 'Anthropic Academy, 2026',
    certs: [
      'Claude Code in Action',
      'Introduction to Model Context Protocol',
      'Claude Platform 101',
      'Claude Code 101',
      'Introduction to Claude Cowork',
      'Claude 101',
    ],
    educationHeading: 'Educación',
    education: 'Tecnólogo en Ingeniería Electrónica, Unidades Tecnológicas de Santander, 2012',
    languagesHeading: 'Idiomas',
    languages: 'Español (nativo) · Inglés (B2+, cinco años trabajando a diario con equipos de Estados Unidos)',
  },
  contact: {
    heading: '¿Buscas un ingeniero frontend?',
    body: 'Trabajo en remoto desde Bucaramanga, Colombia (GMT-5), con cobertura de toda la jornada laboral de Estados Unidos. El correo es la forma más rápida de contactarme.',
    emailLabel: 'Correo',
    elsewhere: 'También en',
  },
  footer: {
    built: 'Hecho con Next.js y CSS. Sin rastreo.',
    source: 'Código en GitHub',
  },
  doit: {
    back: 'Volver al inicio',
    eyebrow: 'Caso de estudio · Cofundador e ingeniero · dic 2025 a hoy',
    title: 'Doit: un coach de IA que lee tu reloj y te explica tu entrenamiento',
    intro:
      'Doit es una plataforma de entrenamiento de resistencia para correr, bici, natación y triatlón. Arma tu temporada hacia atrás desde tu carrera, lee lo que registra tu reloj y te dice en palabras sencillas cómo salió la sesión y qué hacer mañana. La cofundé y la construyo en un equipo de dos ingenieros.',
    facts: [
      { value: '46', label: 'páginas en la web, en producción' },
      { value: '3', label: 'frontends sobre un backend: web de atletas, web de coaches y móvil' },
      { value: '950+', label: 'pruebas Jest en móvil' },
      { value: '65%', label: 'de cobertura en web con Vitest y MSW' },
    ],
    problem: {
      heading: 'El problema',
      paragraphs: [
        'Un plan de entrenamiento descargado de internet no conoce tu semana. Un reloj te entrega decenas de números después de cada sesión y ninguna frase que diga qué significan. La mayoría de deportistas aficionados queda en medio: un plan genérico de un lado y datos crudos del otro.',
        'Doit cierra esa brecha. Le dices tu carrera y los días que puedes entrenar. Arma la temporada, envía cada sesión a tu Garmin y, cuando entrenas, responde dos preguntas: cómo salió y a qué costo.',
      ],
    },
    role: {
      heading: 'Lo que construí',
      intro: 'Trabajo en los tres frontends y en los contratos que comparten con la API.',
      points: [
        'La web del atleta: 46 páginas responsive en Next.js, React y TypeScript, con TanStack Query para el estado del servidor.',
        'La app móvil para iOS y Android desde un solo código en React Native y Expo, con arquitectura offline-first. Está en beta en las tiendas.',
        'El chat con el coach de IA con respuestas en streaming en web y móvil, sobre un backend de LLM construido con LangChain.',
        'Calendario de entrenamiento, mapas de ruta con Mapbox, feed social y notificaciones dentro de la app en ambas plataformas.',
        'Las suites de pruebas: Vitest y MSW en web, Jest en móvil y Playwright para los flujos de punta a punta.',
      ],
    },
    screens: {
      heading: 'El producto',
      note: 'Pantallas reales de mi propia cuenta.',
      web: [
        {
          src: '/doit/today-verdict.webp',
          width: 2168,
          height: 1392,
          alt: 'Pantalla Hoy con el veredicto del día, readiness 91, HRV 57 y sueño 7:30, y la sesión planificada',
          caption: 'Hoy. Un veredicto y luego las razones: readiness, HRV contra tu propia línea base y sueño. Al lado, la sesión planificada.',
        },
        {
          src: '/doit/session-cost.webp',
          width: 1216,
          height: 1128,
          alt: 'Análisis de un fondo largo con las zonas de pulso y 0,5% de deriva aeróbica',
          caption: 'Después de la sesión. «¿A qué costo?» ubica tu pulso medio y tu pico en tus zonas y explica la deriva aeróbica en una frase.',
        },
        {
          src: '/doit/season.webp',
          width: 1224,
          height: 963,
          alt: 'Tarjeta de temporada con 175 días para una media maratón y las fases en una línea de tiempo',
          caption: 'La temporada. Las fases se ordenan hacia atrás desde la carrera objetivo, con el día de hoy marcado en la línea.',
        },
      ],
      mobile: [
        {
          src: '/doit/mobile-today.webp',
          width: 780,
          height: 1694,
          alt: 'Inicio de la app móvil con la cuenta regresiva de la carrera, las fases de la temporada y la semana',
          caption: 'Inicio en móvil: la carrera para la que entrenas, en qué punto de la temporada vas y el día de hoy.',
        },
        {
          src: '/doit/mobile-coach.webp',
          width: 780,
          height: 1694,
          alt: 'Chat móvil donde el coach de IA confirma que cambió dos sesiones y las sincronizó con Garmin',
          caption: 'Chat con el coach: pides un cambio y el coach edita el calendario y lo sincroniza con el reloj.',
        },
      ],
    },
    architecture: {
      heading: 'Arquitectura',
      intro: 'Un monorepo con pnpm y Turborepo. Tres frontends hablan con una API a través de un paquete compartido de tipos de contrato.',
      clients: [
        { name: 'Web de atletas', tech: 'Next.js · TanStack Query' },
        { name: 'Web de coaches', tech: 'Next.js' },
        { name: 'App móvil', tech: 'React Native · Expo' },
      ],
      contract: { name: 'Tipos de contrato compartidos', tech: 'Paquete TypeScript que usan los tres' },
      api: { name: 'API y backend de IA', tech: 'FastAPI · LangChain · PostgreSQL · Redis' },
      services: ['Garmin Health API', 'Apple Health (iOS)', 'Archivos FIT, TCX y GPX', 'Mapbox'],
    },
    decisions: {
      heading: 'Decisiones que definieron el frontend',
      items: [
        {
          title: 'Portar la capacidad, no el diseño',
          body: 'La app móvil es un subconjunto deliberado de la web: lo que un atleta hace desde el teléfono. Cuando una función pasa a móvil, leemos la página web como una especificación de datos y acciones, y diseñamos la pantalla de forma nativa. Descartamos pronto la paridad 1:1, y eso mantuvo la app lo bastante pequeña para probarla bien.',
        },
        {
          title: 'Compartir contratos, nunca UI',
          body: 'La web corre sobre Chakra UI y el móvil sobre React Native; compartir componentes sería pelear con dos modelos de render. Lo que las apps comparten son los tipos de solicitud y respuesta. Esa es la capa donde dos clientes se alejan de la API sin que nadie lo note.',
        },
        {
          title: 'Los números se calculan. La IA narra',
          body: 'Las zonas, la carga y la deriva salen de un motor determinista que se puede auditar y probar. El modelo de lenguaje solo los explica. En el frontend, eso permite que cada frase del coach esté al lado del número del que habla.',
        },
        {
          title: 'El coach pregunta antes de cambiar tu plan',
          body: 'Los ajustes según cómo dormiste o te recuperaste son propuestas. Solo bajan la carga y solo se aplican cuando aceptas. La interfaz trata un cambio en el calendario como algo que confirmas, nunca como algo que te pasa.',
        },
        {
          title: 'Primero la especificación, luego el código',
          body: 'Trabajamos guiados por especificaciones con Claude Code: una spec escrita por función, y luego la implementación y las pruebas contra ella. Para un equipo de dos, es lo que hace sostenibles tres frontends.',
        },
      ],
    },
    testing: {
      heading: 'Pruebas',
      body: 'Un producto que le dice a la gente cuánto entrenar tiene que acertar. La API se simula en la capa de red con MSW, así las pruebas web ejercitan el código real de fetching y caché.',
      items: [
        { value: '950+', label: 'pruebas Jest en la app móvil' },
        { value: '65%', label: 'de cobertura en web con Vitest y MSW' },
        { value: 'E2E', label: 'Playwright en los flujos principales de la web' },
      ],
    },
    cta: {
      heading: 'Míralo funcionando',
      body: 'La web está en producción y es gratis durante la beta.',
      button: 'Abrir Doit',
    },
  },
}
