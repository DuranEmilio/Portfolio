import type { Content } from "./index";

export const es: Content = {
  lang: "es",
  meta: {
    title: "Emilio Duran — Desarrollador full-stack",
    description:
      "Portafolio de Emilio Duran, desarrollador full-stack de Colima, México. Backends con Bun, TypeScript y PostgreSQL, frontends con React y herramientas internas de IA sobre MCP.",
    role: "Desarrollador full-stack",
    location: "Colima, México",
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    contact: "Contacto",
  },
  hero: {
    status: "Disponible para trabajar",
    greeting: "Hey, soy",
    lead: "Desarrollador full-stack enfocado en backend. Construyo APIs, modelos de datos y herramientas internas de IA con Bun, TypeScript y PostgreSQL.",
    facts: [
      { label: "Experiencia", value: "+4 años" },
      { label: "Actualmente", value: "Xilion" },
      { label: "Ubicación", value: "Colima, México" },
    ],
    cta: "Ver proyectos",
    panel: "Una wiki que se documenta sola",
  },
  about: {
    paragraphs: [
      "Soy desarrollador de Colima, México. Llevo los últimos cuatro años en Xilion, la empresa detrás de Yimi, una plataforma de punto de venta.",
      "Empecé ahí como pasante, pasé a liderar el equipo de frontend del punto de venta de Yimi y hoy trabajo en el backend de la plataforma: un monorepo con Bun y TypeScript que tiene API REST, colas de trabajo y PostgreSQL.",
      "Últimamente construyo herramientas de IA para el equipo: un servidor MCP que pone nuestra documentación y las herramientas de soporte dentro del asistente, y una wiki que se actualiza sola cada vez que publicamos a producción.",
    ],
    stack: [
      {
        label: "Backend",
        items: [
          "Bun",
          "TypeScript",
          "Express",
          "PostgreSQL",
          "Drizzle ORM",
          "BullMQ",
          "Redis",
          "Zod",
        ],
      },
      { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
      {
        label: "Herramientas de IA",
        items: ["MCP", "Claude Code", "Obsidian"],
      },
      {
        label: "También he trabajado con",
        items: ["Turborepo", "Firebase", "Astro", "WordPress"],
      },
    ],
  },
  experience: [
    {
      company: "Xilion",
      url: "https://xilion.io",
      period: "2022 — Actualidad",
      roles: [
        {
          date: "Actualmente",
          title: "Desarrollador backend",
          description:
            "Desarrollo el backend de la plataforma Yimi en un monorepo con Bun, TypeScript y Express: API REST, colas con BullMQ y Redis, y PostgreSQL con Drizzle ORM. Migro endpoints del sistema anterior, diseño esquemas y migraciones de base de datos, y construyo herramientas internas con IA, como un servidor MCP y una wiki que se documenta sola.",
          tags: [
            "Bun",
            "TypeScript",
            "Express",
            "PostgreSQL",
            "Drizzle ORM",
            "BullMQ",
            "Redis",
            "MCP",
          ],
        },
        {
          date: "Enero 2024",
          title: "Principal Frontend Engineer",
          description:
            "Lidero un equipo de desarrolladores frontend en el proyecto de Yimi-PDV. Trabajo con tecnologías como React, Next.js y TypeScript.",
          tags: ["React", "Next.js", "TypeScript"],
          link: "https://yimiglobal.com",
        },
        {
          date: "Junio 2022",
          title: "Intern",
          description:
            "Participé en un programa de pasantías donde aprendí desarrollo web trabajando en proyectos reales, enfocado en frontend con React, Next.js, Tailwind CSS y TypeScript.",
          tags: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
        },
      ],
    },
  ],
  projects: [
    {
      slug: "skip-locked",
      title: "skip-locked",
      kind: "Librería de código abierto",
      description:
        "Una cola de trabajos para Bun que vive en la base de datos PostgreSQL de la aplicación, sin Redis y sin dependencias. Un trabajo se encola en la misma transacción que los datos a los que pertenece, y las pruebas matan procesos worker a mitad de un trabajo para comprobar que ninguno se pierde.",
      tags: ["Bun", "TypeScript", "PostgreSQL", "GitHub Actions"],
      repo: "https://github.com/DuranEmilio/skip-locked",
      caseStudy: {
        lead: "Una cola de trabajos para Bun que vive en tu base de datos PostgreSQL: sin Redis, sin dependencias y con pruebas que matan workers a mitad de un trabajo para comprobar que ninguno se pierde.",
        meta: [
          { label: "Rol", value: "Diseño e implementación" },
          { label: "Periodo", value: "Dic 2026" },
          { label: "Estado", value: "Código abierto, v0.2" },
        ],
        context: [
          "Con una cola en Redis, guardar una fila y encolar su trabajo son dos escrituras en dos sistemas. Una puede salir bien y la otra fallar: un correo de bienvenida para un usuario cuya transacción se revirtió, o un usuario que nunca lo recibe.",
          "skip-locked guarda los trabajos en la misma base de datos PostgreSQL que los datos, así que ambos se escriben en una sola transacción. Usa el cliente de PostgreSQL que viene con Bun, por lo que la librería no tiene dependencias y es lo bastante pequeña para leerse: un archivo de unas 600 líneas.",
        ],
        built: [
          "La librería: encolado transaccional, reintentos con espera, trabajos programados, recuperación tras caídas y apagado ordenado.",
          "La versión 0.2: prioridades, claves de deduplicación, trabajos recurrentes, encolado por lotes, retención de trabajos terminados y conteos por estado. Sus migraciones actualizan una base de datos de la v0.1 y conservan sus trabajos.",
          "Pruebas que corren contra un PostgreSQL real, entre ellas dos que matan un proceso worker con SIGKILL a mitad de un trabajo.",
          "Una prueba de caos: se encolan 6,000 trabajos, uno de cada diez en una transacción que se revierte, mientras cuatro procesos worker los ejecutan y uno es matado y reemplazado cada 150 a 400 ms.",
          "Una revisión de las propias pruebas: un script rompe la librería de 28 maneras, una a la vez, y espera que alguna prueba falle en cada una.",
          "Un benchmark contra BullMQ sobre Redis, con su método y sus límites por escrito.",
        ],
        diagram: {
          kind: "flow",
          caption:
            "La vida de un trabajo, de la transacción de quien lo encola a una fila borrada.",
          steps: [
            {
              label: "enqueue()",
              note: "Inserta el trabajo dentro de la transacción de quien llama",
            },
            {
              label: "COMMIT",
              note: "El trabajo se vuelve visible. Tras un rollback nunca existió",
            },
            {
              label: "NOTIFY",
              note: "PostgreSQL despierta a los workers al hacer commit, así que un trabajo nuevo no espera al siguiente sondeo",
            },
            {
              label: "Reserva",
              note: "Un solo worker lo toma con FOR UPDATE SKIP LOCKED y escribe un lease en la fila",
            },
            {
              label: "Handler",
              note: "Corre mientras el lease se renueva. Si el worker muere, el lease vence y el trabajo vuelve a la cola",
            },
            {
              label: "Borrado",
              note: "La consulta que toma los siguientes trabajos también borra los terminados",
            },
          ],
        },
        decisions: [
          {
            title: "Leases, no transacciones abiertas",
            body: "Una reserva es una fecha en la fila, no un bloqueo sostenido por una transacción abierta. Las transacciones son cortas, un trabajo en ejecución no ocupa ninguna conexión y un worker muerto no necesita detección: su lease deja de renovarse y vence.",
          },
          {
            title: "Un worker que llega tarde no cambia nada",
            body: "Cada reserva incrementa el contador de intentos del trabajo, y cada escritura de un worker lo comprueba. Un worker que perdió su lease y termina tarde encuentra que su reserva ya no existe, y su resultado se descarta.",
          },
          {
            title: "Una consulta por vuelta",
            body: "El ciclo de un worker envía una sola consulta que borra los trabajos que terminó y toma los siguientes. Un worker libre actúa de inmediato, y uno ocupado paga un viaje a la base de datos y un commit por muchos trabajos.",
          },
          {
            title: "Decir lo que no garantiza",
            body: "La entrega es al menos una vez: un trabajo puede correr dos veces si un worker muere después de hacer el trabajo y antes de registrarlo. El README lo dice, junto con todo lo demás que la librería no hace, con la misma claridad que lo que sí hace.",
          },
        ],
        stats: [
          { value: "0", label: "Dependencias" },
          { value: "0", label: "Trabajos perdidos en la prueba de caos" },
          { value: "28/28", label: "Fallos sembrados detectados" },
          { value: "~30k", label: "Trabajos por segundo" },
        ],
        statsNote:
          "Medido en diciembre de 2026 en una sola laptop, con todo en Docker. La prueba de caos mata unos 45 workers por corrida. BullMQ sobre Redis ejecuta trabajos al mismo ritmo con su configuración por defecto y los encola unas 7 veces más rápido. Cuando ambos escriben cada trabajo a disco primero, skip-locked los ejecuta unas 3 veces más rápido y los encola unas 2.5 veces más lento.",
        learnings: [
          "El benchmark cambió el diseño. La primera corrida midió 5,810 trabajos por segundo y mostró que el worker gastaba una consulta por cada trabajo terminado. Con ese borrado unido a la reserva, la misma fase midió cerca de 14,000.",
          "Una consulta rápida puede depender de estadísticas que la tabla no tiene. En una tabla nueva, PostgreSQL planeaba cada reserva como un ordenamiento de todos los trabajos pendientes: 20,000 entradas del índice leídas para tomar 50. La reserva ahora corre en una función que prohíbe ordenar y lee unas 100, y la misma fase mide más de 30,000 trabajos por segundo.",
          "Una prueba no demuestra nada hasta que se le ha visto fallar. Un fallo sembrado, quitar la espera entre reintentos, pasó toda la suite al principio: la prueba comprobaba que el trabajo se reintentaba, no cuándo. Ahora mide la espera.",
          "Comparar configuraciones por defecto es comparar dos promesas distintas. Redis responde antes de que el trabajo esté en disco y PostgreSQL después, así que el benchmark empareja las configuraciones según lo que pueden perder en una caída.",
        ],
      },
    },
    {
      slug: "yimi-api",
      title: "Yimi API",
      kind: "Backend en monorepo",
      description:
        "Backend de la plataforma Yimi: un monorepo con Turborepo y Bun que reúne la API REST, colas de trabajo, tareas programadas, webhooks y tiempo real, con paquetes compartidos entre servicios. Trabajo en la migración de endpoints del sistema anterior y en el diseño de esquemas y migraciones de base de datos.",
      tags: [
        "Bun",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Drizzle ORM",
        "BullMQ + Redis",
      ],
      caseStudy: {
        lead: "El backend de una plataforma de punto de venta, reconstruido como un solo monorepo en TypeScript donde todos los servicios comparten el mismo esquema, permisos y logging.",
        meta: [
          { label: "Rol", value: "Desarrollador backend" },
          { label: "Periodo", value: "Dic 2025 — Actualidad" },
          { label: "Estado", value: "En producción" },
        ],
        context: [
          "Yimi es una plataforma de punto de venta cuyo backend se está moviendo, endpoint por endpoint, de un sistema anterior a una base de código nueva.",
          "El backend nuevo es un monorepo. En lugar de un servidor grande, servicios pequeños comparten un conjunto de paquetes internos para todo lo que debe comportarse igual en todas partes: el esquema de base de datos, los permisos, el logging y las definiciones de OpenAPI.",
        ],
        built: [
          "Migro endpoints del sistema anterior a la nueva API REST.",
          "Diseño esquemas de base de datos y escribo las migraciones que los publican.",
          "Construyo funcionalidades de punta a punta entre servicios: rutas de la API, trabajos en segundo plano y los eventos que los conectan.",
          "Cubro el trabajo con pruebas; la suite compartida ya supera los 300 archivos de test.",
        ],
        diagram: {
          kind: "layers",
          caption:
            "Los servicios se mantienen pequeños porque las reglas viven en los paquetes compartidos.",
          rows: [
            {
              label: "Clientes",
              items: [
                "Punto de venta",
                "Panel de administración",
                "Portal de clientes",
                "Asistentes de IA",
              ],
            },
            {
              label: "Servicios",
              items: ["api", "realtime", "webhook", "queues", "cron", "mcp"],
            },
            {
              label: "Paquetes compartidos",
              items: [
                "db",
                "permissions",
                "logger",
                "openapi",
                "event dispatcher",
                "docs",
              ],
            },
            { label: "Datos", items: ["PostgreSQL", "Redis"] },
          ],
        },
        decisions: [
          {
            title: "Un esquema, una fuente de verdad",
            body: "El esquema de Drizzle y sus migraciones SQL viven en un solo paquete que todos los servicios importan. Una tabla cambia en un lugar y el verificador de tipos señala cada consulta que debe actualizarse.",
          },
          {
            title: "El trabajo lento va a una cola",
            body: "Lo que no necesita terminar dentro de la petición corre como un job de BullMQ sobre Redis, en su propio servicio. La API se mantiene rápida y un job que falla se reintenta por separado.",
          },
          {
            title: "Las migraciones las revisa una persona",
            body: "Los asistentes de IA ayudan a escribir código en todo el monorepo, pero las migraciones de esquema siempre las escribe y revisa una persona. Una mala migración es el único error que un redeploy no deshace.",
          },
        ],
        stats: [
          { value: "221", label: "Definiciones de rutas" },
          { value: "75", label: "Tablas" },
          { value: "115", label: "Migraciones SQL" },
          { value: "305", label: "Archivos de test" },
        ],
        statsNote:
          "Cifras de toda la base de código, construida por el equipo y contadas en diciembre de 2026. Mi parte: más de 150 commits desde diciembre de 2025.",
        learnings: [
          "Las firmas de los webhooks necesitan el cuerpo crudo de la petición. Un parser JSON global ya había consumido el stream cuando corría el parser crudo de la ruta, así que la firma nunca podía coincidir. Capturar el cuerpo crudo una sola vez, en el parser global, lo resolvió de raíz.",
        ],
      },
    },
    {
      slug: "yimi-mcp",
      title: "Yimi MCP",
      kind: "Servidor MCP",
      description:
        "Servidor Model Context Protocol que conecta asistentes de IA con la plataforma: el equipo consulta la documentación y usa herramientas internas de soporte desde su asistente, con permisos por herramienta.",
      tags: ["MCP", "Bun", "TypeScript", "Zod"],
      caseStudy: {
        lead: "Un servidor MCP que pone la documentación del equipo y sus herramientas de soporte dentro del asistente de IA que ya usan.",
        meta: [
          { label: "Rol", value: "Diseño e implementación" },
          { label: "Periodo", value: "Jul 2026 — Actualidad" },
          { label: "Estado", value: "En producción" },
        ],
        context: [
          "La documentación de la plataforma vive en una wiki de varios cientos de páginas, y el trabajo rutinario de soporte se hace en un panel de administración.",
          "El servidor MCP expone ambos a los asistentes de IA, de modo que un desarrollador o un agente de soporte puede preguntar en lenguaje natural y recibir una respuesta respaldada por la documentación o por datos en vivo.",
        ],
        built: [
          "Herramientas de documentación: búsqueda de texto completo en la wiki y lectura de páginas, con el mismo corpus que la vista de docs del panel de administración.",
          "Herramientas de soporte: consultas de cuentas y operaciones rutinarias de soporte, cada una detrás de su propio permiso.",
          "Dos puntos de entrada sobre la misma definición del servidor: stdio para desarrollo local y Streamable HTTP sin estado para el equipo.",
          "Un índice de texto completo construido en el mismo proceso con MiniSearch: más peso al título, búsqueda por prefijo, tolerancia a errores de tecleo y un fragmento alrededor de la primera coincidencia.",
        ],
        diagram: {
          kind: "flow",
          caption:
            "De una pregunta a una respuesta respaldada por la plataforma.",
          steps: [
            {
              label: "Pregunta",
              note: "Un desarrollador o agente de soporte le pregunta a su asistente",
            },
            {
              label: "Cliente MCP",
              note: "Elige una herramienta entre las que tiene permitido ver",
            },
            {
              label: "Transporte",
              note: "stdio en local, Streamable HTTP para el equipo",
            },
            {
              label: "Permisos",
              note: "La petición registra solo las herramientas que su identidad puede llamar",
            },
            {
              label: "Herramienta",
              note: "Entrada y salida validadas con Zod",
            },
            {
              label: "Fuente",
              note: "El índice de docs o datos en vivo de la plataforma",
            },
          ],
        },
        decisions: [
          {
            title: "Una herramienta que no puedes llamar no existe",
            body: "Cada petición construye un servidor solo con las herramientas que su identidad puede usar. El asistente nunca lista, ni intenta, una herramienta para la que la persona no tiene permiso.",
          },
          {
            title: "Sin estado sobre HTTP",
            body: "Una instancia nueva del servidor por petición evita estado compartido entre llamadas concurrentes y hace gratis el registro por identidad. Lo costoso, el índice de búsqueda, se guarda en caché a nivel de módulo.",
          },
          {
            title: "Búsqueda sin infraestructura",
            body: "El índice se construye de forma perezosa, en el mismo proceso, con la primera consulta: cientos de páginas en menos de un segundo. Se reconstruye solo cuando la wiki avanza, sin un servicio de búsqueda que desplegar o sincronizar.",
          },
          {
            title: "Las herramientas atadas a una máquina se quedan en local",
            body: "Las herramientas que necesitan un checkout local y un CLI con sesión iniciada, como disparar una ingesta de documentación, se registran solo en la entrada stdio y nunca por HTTP.",
          },
        ],
        stats: [
          { value: "20", label: "Herramientas" },
          { value: "2", label: "Transportes" },
          { value: "~500", label: "Páginas consultables" },
          { value: "0", label: "Servicios de búsqueda que operar" },
        ],
        statsNote: "Contado en el repositorio en diciembre de 2026.",
        learnings: [
          "Responder desde la wiki es más rápido y barato que dejar que el asistente lea el código fuente: unas pocas páginas de contexto curado en lugar de decenas de archivos.",
        ],
      },
    },
    {
      slug: "yimi-wiki",
      title: "Wiki Yimi",
      kind: "Documentación viva",
      description:
        "Bóveda de Obsidian mantenida por un LLM que documenta el backend y el frontend: endpoints, entidades, módulos, convenciones y decisiones de arquitectura. Un pipeline la actualiza sola con cada push a producción.",
      tags: ["Obsidian", "Claude Code", "GitHub Webhooks", "Markdown"],
      caseStudy: {
        lead: "Una wiki de documentación que se reescribe sola: cada push a producción inicia un pipeline donde Claude actualiza las páginas afectadas y un linter decide si el resultado se publica.",
        meta: [
          { label: "Rol", value: "Diseño e implementación" },
          { label: "Periodo", value: "2026 — Actualidad" },
          { label: "Estado", value: "En uso por el equipo" },
        ],
        context: [
          "La documentación queda desactualizada en cuanto el código se publica. La wiki de Yimi es una bóveda de Obsidian escrita y mantenida por un LLM: una página por endpoint, entidad, módulo, convención y decisión de arquitectura, todas enlazadas entre sí.",
          "Mantener al día cerca de 500 páginas a mano nunca fue realista, así que actualizarlas se volvió un paso del pipeline de entrega.",
        ],
        built: [
          "El worker de ingesta: calcula qué cambió desde el último commit documentado, corre Claude Code en modo headless sobre ese delta, pasa el linter y publica la bóveda.",
          "El receptor del webhook que lo inicia con cada push a producción.",
          "Un linter determinista que bloquea el push si hay nombres de página duplicados o enlaces rotos.",
          "La vista de docs del panel de administración y las herramientas MCP que leen las mismas páginas.",
        ],
        diagram: {
          kind: "flow",
          caption: "Cada push a producción termina en una wiki actualizada.",
          steps: [
            {
              label: "git push",
              note: "El código llega a la rama de producción",
            },
            {
              label: "Webhook",
              note: "GitHub avisa a la plataforma, que responde de inmediato",
            },
            {
              label: "Worker",
              note: "Calcula el delta desde el último commit documentado",
            },
            {
              label: "Claude Code",
              note: "Corre en modo headless y actualiza las páginas afectadas",
            },
            {
              label: "Lint",
              note: "Bloquea nombres duplicados y enlaces rotos",
            },
            {
              label: "Wiki",
              note: "Se publica la bóveda; docs y búsqueda se refrescan",
            },
          ],
        },
        decisions: [
          {
            title: "Una línea base lo hace idempotente",
            body: "La bóveda registra el último commit que documentó, y cada corrida trabaja sobre el delta desde ahí. Un webhook reenviado o un redeploy no encuentra nada que hacer, y una corrida fallida la retoma el siguiente push.",
          },
          {
            title: "El linter tiene la última palabra",
            body: "El modelo escribe; una verificación determinista decide. Un nombre de página duplicado o un enlace roto en un archivo tocado detiene el push y deja la bóveda para que una persona la revise.",
          },
          {
            title: "Los deltas grandes se dividen, no se resumen",
            body: "Una corrida desatendida rechaza un delta que supera un umbral: una sola pasada sobre demasiados commits los documenta por encima y aun así avanza la línea base, lo que deja una laguna permanente. Los deltas grandes corren en tramos supervisados, cada uno con su propio commit, así que un fallo a la mitad se reanuda desde el último.",
          },
          {
            title: "Primero responder, después trabajar",
            body: "El receptor responde el webhook de inmediato y el trabajo real ocurre en un proceso en segundo plano, muy lejos del tiempo de espera de quien lo envía.",
          },
        ],
        stats: [
          { value: "~500", label: "Páginas enlazadas" },
          { value: "191", label: "Endpoints documentados" },
          { value: "85", label: "Entidades" },
          { value: "22", label: "Decisiones de arquitectura" },
        ],
        statsNote: "Contado en la bóveda en diciembre de 2026.",
        learnings: [
          "Un proceso hijo hereda más de lo que esperas. Claude Code, lanzado desde un servidor Bun que corría bajo un depurador, heredó las variables del inspector (BUN_INSPECT) y falló con EADDRINUSE. Quitar solo esas variables lo resolvió; vaciar todo el entorno rompía el CLI.",
          "La automatización necesita una forma de decir que no. El comportamiento más valioso del pipeline es saber cuándo no debe correr desatendido.",
        ],
      },
    },
    {
      slug: "loyalty-portal",
      title: "Portal de lealtad",
      kind: "Tarjetas de sellos",
      description:
        "Tarjetas de sellos para los negocios de Yimi: cada negocio configura su tarjeta y su recompensa, y sus clientes acumulan sellos al comprar. Construí el portal donde el cliente se registra y consulta su tarjeta, y los pases para llevarla en Apple Wallet y Google Wallet.",
      facts: [
        "Registro con enlace de un solo uso",
        "Tarjeta del cliente con código QR",
        "Pases para Apple Wallet y Google Wallet",
      ],
      tags: ["React", "Bun", "Tailwind CSS", "TypeScript"],
    },
    {
      slug: "yimi-pdv",
      title: "Yimi PDV (coworking)",
      kind: "Punto de venta",
      description:
        "Aplicación web de punto de venta (POS) desarrollada con Next.js, React, PostgreSQL, Firebase y Tailwind. Permite gestionar un negocio de manera eficiente.",
      image: { src: "/projects/yimi-pdv.webp", width: 1280, height: 720 },
      link: "https://web.yimiglobal.com",
      tags: ["React", "Next.js", "Tailwind CSS"],
    },
    {
      slug: "xilion",
      title: "Xilion",
      kind: "Kioscos de autoservicio",
      description:
        "Página informativa de la empresa Xilion, dedicada a la venta de kioscos de autoservicio para restaurantes y comercios. Desarrollada con Astro y manejo de contenido con Markdown.",
      image: { src: "/projects/xilion-page.webp", width: 1920, height: 1080 },
      link: "https://xilion.io",
      tags: ["Astro", "Markdown", "WordPress"],
    },
  ],
  contact: { title: "Contáctame para colaborar" },
  ui: {
    skip: "Saltar al contenido",
    theme: "Cambiar entre tema claro y oscuro",
    learnMore: "Saber más",
    liveSite: "Sitio en vivo",
    privateRepo: "Repositorio privado",
    readCase: "Leer caso de estudio",
    allProjects: "Todos los proyectos",
    nextProject: "Siguiente proyecto",
    moreProjects: "Más proyectos",
    source: "Código",
    backToTop: "Volver arriba",
    sections: {
      context: "Contexto",
      built: "Mi trabajo",
      how: "Cómo funciona",
      decisions: "Decisiones",
      numbers: "En números",
      learned: "Lo que aprendí",
    },
    cv: { profile: "Perfil", skills: "Habilidades", download: "Descargar PDF" },
    notFound: {
      title: "Página no encontrada",
      body: "Esta página no existe o cambió de lugar.",
      home: "Volver al inicio",
    },
  },
};
