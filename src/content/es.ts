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
      npm: "https://www.npmjs.com/package/skip-locked",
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
      slug: "signed-and-delivered",
      title: "signed-and-delivered",
      kind: "Servicio de código abierto",
      description:
        "Un servicio que entrega webhooks, para Bun y PostgreSQL. Envía una petición HTTP firmada a cada URL que un cliente registró, sigue intentando durante unos tres días y registra cada intento. Su cola es skip-locked, así que todo el servicio es un proceso y una base de datos, y las pruebas lo matan a mitad de una petición para comprobar que cada entrega termina de todos modos.",
      tags: ["Bun", "TypeScript", "PostgreSQL", "React", "Docker"],
      repo: "https://github.com/DuranEmilio/signed-and-delivered",
      image: {
        src: "/projects/signed-and-delivered-panel.webp",
        width: 1920,
        height: 1080,
        still: "/projects/signed-and-delivered-panel-still.webp",
        caption:
          "El panel mientras un endpoint recibe un mensaje y otro responde 503 dos veces, hasta que el mensaje se reenvía a mano.",
      },
      caseStudy: {
        lead: "Un servicio que entrega webhooks: firma cada petición, sigue intentando durante unos tres días y registra cada intento, en un solo proceso de Bun y una sola base de datos PostgreSQL.",
        meta: [
          { label: "Rol", value: "Diseño e implementación" },
          { label: "Periodo", value: "Dic 2026" },
          { label: "Estado", value: "Código abierto, v0.1" },
        ],
        context: [
          "Un webhook es una petición HTTP a un servidor que opera alguien más. Ese servidor puede estar caído, lento o ya no existir, y necesita saber que la petición de verdad viene de ti. Enviar webhooks bien implica firmas, reintentos que duran días y un registro de cada intento.",
          "signed-and-delivered hace ese trabajo como un servicio aparte. Un backend le avisa que algo le pasó a uno de sus clientes, y el servicio entrega el evento a cada URL que ese cliente registró. La cola es skip-locked, mi propia librería, que vive en la base de datos PostgreSQL del servicio, así que un mensaje y sus entregas se escriben en una sola transacción y no hay un Redis que operar.",
        ],
        built: [
          "La especificación, escrita antes que el código: qué promete el servicio, qué no promete y cómo se prueba cada promesa.",
          "El servicio: una API HTTP para aplicaciones, endpoints y mensajes, y los workers que los entregan, en unas 1,200 líneas de TypeScript.",
          "Firmas que siguen Standard Webhooks. Durante las 24 horas posteriores a la rotación de un secreto, cada petición lleva la firma nueva y la anterior.",
          "Reintentos con un calendario de 10 intentos en poco más de 75 horas que respeta retry-after. Un endpoint que responde 410, o que falla un calendario completo sin un solo éxito, queda deshabilitado.",
          "Una protección contra peticiones a direcciones privadas, sin importar lo que la URL de un webhook diga o a dónde resuelva.",
          "Un panel en React, servido por el mismo proceso, para leer cada intento y reenviar un mensaje.",
          "Pruebas contra un PostgreSQL real y servidores HTTP reales, una prueba de caos y un script que rompe el servicio de 53 maneras, una a la vez, y espera que alguna prueba falle en cada una.",
        ],
        diagram: {
          kind: "flow",
          caption:
            "La vida de un mensaje, de la llamada a la API a un intento registrado.",
          steps: [
            {
              label: "Mensaje",
              note: "Una transacción guarda el mensaje, una entrega por cada endpoint que quiere su tipo y un trabajo por cada entrega",
            },
            {
              label: "Trabajo",
              note: "PostgreSQL despierta a los workers al hacer commit. El trabajo solo le dice a uno de ellos que revise esa entrega ahora",
            },
            {
              label: "Resolución",
              note: "Se resuelve el nombre y se revisa cada dirección. Si alguna es privada, no se envía nada",
            },
            {
              label: "Firma",
              note: "HMAC-SHA256 sobre el id, la marca de tiempo y los bytes exactos del cuerpo",
            },
            {
              label: "Envío",
              note: "A la dirección que se revisó, con el nombre en Host y en el handshake de TLS. 15 segundos en total",
            },
            {
              label: "Registro",
              note: "Una transacción escribe el intento, y termina la entrega o encola el siguiente intento",
            },
          ],
        },
        decisions: [
          {
            title: "La tabla es la verdad, un trabajo es un aviso",
            body: "El estado de una entrega es una fila en una tabla. Un trabajo en la cola solo le dice a un worker que revise esa entrega ahora: uno que llega dos veces o tarde no encuentra nada que hacer, y uno que nunca llega se detecta y su intento se registra como perdido.",
          },
          {
            title: "Conectar a la dirección que se revisó",
            body: "La URL de un webhook la escribe alguien más, y la petición sale desde dentro de la red. El servicio resuelve el nombre, lo rechaza si alguna de sus direcciones no es pública y se conecta a la dirección que revisó. El nombre no se resuelve una segunda vez, así que no puede dar otra respuesta entre la revisión y la conexión.",
          },
          {
            title: "Ninguna transacción mientras una petición está en camino",
            body: "Un endpoint puede tardar 15 segundos en responder, y durante ese tiempo el worker no mantiene ninguna transacción ni ninguna conexión a la base de datos. Registrar el intento y encolar el siguiente son una sola transacción al final. Un worker que muere antes de esa transacción no deja nada escrito, y el trabajo vuelve a correr.",
          },
          {
            title: "Un estándar, revisado con código ajeno",
            body: "Las peticiones se firman como describe Standard Webhooks, así que quien las recibe las verifica con una librería que ya existe para su lenguaje. Las pruebas hacen lo mismo: cada petición que recibe un servidor de prueba se verifica con la librería de referencia, no con código de este proyecto.",
          },
        ],
        stats: [
          { value: "11", label: "Promesas, cada una con su prueba" },
          { value: "0", label: "Entregas perdidas en la prueba de caos" },
          { value: "53/53", label: "Fallos sembrados detectados" },
          { value: "~75 h", label: "De reintentos antes de rendirse" },
        ],
        statsNote:
          "Contado y medido en diciembre de 2026 en una sola laptop, con PostgreSQL en Docker. La prueba de caos envía 4,000 mensajes a tres endpoints que fallan tres de cada diez peticiones, mientras corren tres procesos del servicio y uno es matado y reemplazado cada 150 a 400 ms. Una corrida típica mata unos 65 procesos y hace unas 17,600 peticiones para sus 12,000 entregas, y cada petición lleva una firma válida.",
        learnings: [
          "Escribir primero la especificación puso las preguntas difíciles al principio. Una era si Bun comprueba un certificado contra el nombre cuando la URL lleva una dirección. Una prueba con su propia autoridad certificadora la respondió: el nombre del certificado recibe un 200, y cualquier otro nombre es rechazado.",
          "Construir sobre mi propia librería mostró lo que le falta. skip-locked le da a su función de espera el número del intento y no el error, así que la cola no puede esperar un retry-after por sí sola. Por eso aquí cada intento es un trabajo aparte.",
          "Los reintentos de una cola y los de una entrega son cosas distintas. La cola le da a cada trabajo cinco intentos para lo que no es culpa del endpoint, como un proceso que fue matado. Un trabajo que los agota es un aviso que se perdió, así que un trabajo que corre cada minuto lo encuentra, registra el intento como fallido, y la entrega sigue con su calendario.",
        ],
      },
    },
    {
      slug: "same-page",
      title: "same-page",
      kind: "Aplicación de código abierto",
      description:
        "Un tablero kanban que sigue funcionando sin conexión, para Bun y PostgreSQL. Un cambio se guarda en el dispositivo antes de mostrarse y llega al servidor cuando vuelve la red. El navegador y el servidor corren el mismo código para cada cambio, y las pruebas matan servidores, tiran peticiones y cierran pestañas para comprobar que ningún cambio se pierde ni se aplica dos veces.",
      tags: ["Bun", "TypeScript", "PostgreSQL", "React", "IndexedDB"],
      repo: "https://github.com/DuranEmilio/same-page",
      caseStudy: {
        lead: "Un tablero kanban que sigue funcionando sin conexión: cada cambio se guarda en el dispositivo antes de mostrarse, y el servidor, un proceso de Bun con PostgreSQL, decide qué se queda.",
        meta: [
          { label: "Rol", value: "Diseño e implementación" },
          { label: "Periodo", value: "Dic 2026" },
          { label: "Estado", value: "Código abierto, v0.1" },
        ],
        context: [
          "Una aplicación que funciona sin conexión tiene que decir qué pasa con un cambio hecho en un avión: dónde espera, qué pasa cuando llega dos veces y quién gana cuando alguien más cambió la misma tarjeta mientras tanto. Motores de sincronización como Zero lo resuelven con un servicio propio que mantiene una réplica de la base de datos.",
          "same-page es una versión pequeña del mismo modelo, lo bastante corta para leerse. El tablero es el ejemplo y lo importante es la sincronización debajo: el navegador guarda su copia en IndexedDB, el servidor guarda la verdad en cuatro tablas de PostgreSQL, y no hay slot de replicación ni otro servicio además del proceso de la aplicación.",
        ],
        built: [
          "La especificación, escrita antes que el código: nueve promesas, lo que la aplicación no promete y cómo se prueba cada promesa. Cambió junto con el código cada vez que el código demostró que estaba mal.",
          "La sincronización: mutadores que el navegador y el servidor corren con el mismo código, push y pull con el último id de mutación de cada cliente, y eventos del servidor que despierta LISTEN/NOTIFY. Unas 1,400 líneas de TypeScript con el servidor y el service worker.",
          "El tablero en React y CSS plano, unas 800 líneas: columnas y tarjetas que se agregan, editan, mueven y borran arrastrando o con el teclado, también sin conexión.",
          "Un service worker que abre la aplicación sin red después de la primera visita, y un BroadcastChannel y un Web Lock para que dos pestañas vean los cambios de la otra y no envíen los mismos.",
          "Pruebas contra un PostgreSQL real, y en Chrome sin ventana para lo que necesita un navegador: un tablero editado con el servidor caído, su pestaña cerrada y abierta de nuevo sin red, y sus cambios en el servidor en cuanto vuelve.",
          "Una prueba de caos, y un script que rompe la aplicación de 37 maneras, una a la vez, y espera que alguna prueba falle en cada una.",
        ],
        diagram: {
          kind: "flow",
          caption: "La vida de un cambio, de una tecla a todas las pantallas.",
          steps: [
            {
              label: "Mutador",
              note: "La pestaña aplica la mutación a su copia. Si ahí se rechaza, no se guarda nada y se le avisa a la persona",
            },
            {
              label: "IndexedDB",
              note: "Una transacción guarda la mutación con el siguiente id del cliente. Solo entonces se muestra el cambio, y las otras pestañas se enteran",
            },
            {
              label: "Push",
              note: "Las mutaciones pendientes van al servidor en orden. Un Web Lock evita que dos pestañas envíen las mismas",
            },
            {
              label: "Aplicar",
              note: "Una transacción sube la versión del tablero, lo que lo bloquea, salta lo que ya se aplicó y corre los mismos mutadores sobre los datos del servidor",
            },
            {
              label: "NOTIFY",
              note: "Cada proceso del servidor escucha la versión nueva y la pasa a los flujos de eventos del tablero",
            },
            {
              label: "Pull",
              note: "Cada pestaña trae lo que cambió desde su versión, quita las mutaciones que terminaron y corre el resto encima",
            },
          ],
        },
        decisions: [
          {
            title: "Un cambio es una función que corre dos veces",
            body: "Una mutación es un nombre y sus argumentos, no las filas que cambia. El navegador corre su mutador para mostrar el cambio al instante, y el servidor corre el mismo código sobre sus propios datos, así que una tarjeta movida queda después de la tarjeta que eligió la persona aunque las posiciones hayan cambiado mientras tanto. El resultado del servidor es el que se queda.",
          },
          {
            title: "Guardado antes de mostrarse",
            body: "Un cambio aparece solo cuando termina la transacción de IndexedDB que lo guarda. Cerrar la pestaña, recargar o perder la red después de eso no pierde nada, y el estado siempre dice cuántos cambios están esperando.",
          },
          {
            title: "La versión del tablero es su candado",
            body: "Un push empieza sumando uno a la versión del tablero, lo que bloquea su fila, así que las versiones de un tablero se confirman en orden. Sin eso, un push podría tomar la versión 10 y confirmarse después de otro que tomó la 11, y una pestaña que hizo pull entre ambos nunca recibiría la versión 10. Una prueba falla si se quita el candado.",
          },
          {
            title: "Ningún reloj decide nada",
            body: "Cuando dos personas cambian el mismo campo, gana el cambio que el servidor aplica al último, el campo completo: los caracteres no se mezclan, como hacen los CRDT como Yjs. Al último significa el orden de las transacciones del servidor, no los relojes de los dispositivos.",
          },
        ],
        stats: [
          { value: "9", label: "Promesas, cada una con su prueba" },
          {
            value: "0",
            label:
              "Cambios perdidos o aplicados dos veces en la prueba de caos",
          },
          { value: "37/37", label: "Fallos sembrados detectados" },
          {
            value: "~3 ms",
            label: "Mediana de un push en un tablero de 2,000 filas",
          },
        ],
        statsNote:
          "Contado y medido en diciembre de 2026. En CI, la prueba de caos pone a 50 clientes a hacer 5,000 cambios en un tablero contra dos procesos del servidor, mientras se matan unas dos docenas de servidores, se tiran miles de peticiones, se pierden cientos de respuestas y los clientes se quedan sin red y vuelven a abrir sus pestañas. Cada cambio termina aplicado o rechazado una sola vez, y cada pantalla termina mostrando la tabla. Los tiempos son de una laptop con un Apple M2 y 1,995 filas en un tablero: un push de un cambio tarda 2.8 ms (5.4 ms en el p95) y un pull del tablero completo 3.3 ms.",
        learnings: [
          "Una prueba de caos encuentra lo que una lectura cuidadosa no. El ciclo de sincronización quitaba su marca de ocupado un microtask después de que terminaba un push, así que un push pedido en ese hueco se perdía hasta el siguiente cambio. La prueba lo había escondido al decirles a todos los clientes al final que la red había vuelto, lo que arrancaba un push de todos modos. Sin ese empujón, falló.",
          "Los ids vienen del cliente, para que una tarjeta hecha sin conexión ya tenga el suyo. Hasta que los mutadores revisaron su forma, se podía crear una columna con el id de la fila que guarda el título del tablero y sobrescribirlo. La especificación ganó un rechazo para eso.",
          "Una prueba sin conexión puede pasar por la razón equivocada. Chrome podía abrir la aplicación sin red desde su caché HTTP, que puede vaciar en cualquier momento. La prueba ahora vacía esa caché primero, así que solo cuenta lo que guarda el service worker.",
          "El navegador decide cuánto dura guardado. Safari 26.5 corrió el tablero sin conexión, entre pestañas cerradas y en dos pestañas a la vez, pero no le dio al sitio almacenamiento persistente cuando la aplicación lo pidió. Un cambio pendiente dura lo que el navegador conserve los datos del sitio, y la especificación lo dice en vez de prometer más.",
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
