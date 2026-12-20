const portfolio ={
  "systems": [
    {
      "id": "host-menu",
      "brand": "HOST Posadas",
      "title": "Menú digital HOST",
      "summary": "El sitio que usan los clientes para consultar productos, personalizar su pedido, aprovechar descuentos y sumar puntos desde el celular.",
      "features": [
        "Catálogo interactivo, categorías, búsqueda e imágenes de productos",
        "Opcionales configurables, carrito y promociones",
        "Pedidos por WhatsApp con datos de entrega y medios de pago",
        "Registro de clientes, puntos, recompensas y canjes"
      ],
      "stack": [
        "HTML",
        "CSS",
        "JavaScript",
        "Supabase",
        "WhatsApp"
      ],
      "link": "https://allggames.github.io/host-menu/",
      "kind": "Desarrollo web",
      "linkLabel": "Abrir menú digital"
    },
    {
      "id": "host-admin",
      "brand": "HOST Posadas",
      "title": "Administrador del menú HOST",
      "summary": "Panel privado para mantener actualizado el menú digital, organizar los pedidos y administrar el programa de fidelización sin editar el código.",
      "features": [
        "Alta, edición, eliminación y orden de productos y categorías",
        "Biblioteca de grupos de opcionales con límites mínimo y máximo",
        "Pedidos iniciados por WhatsApp, clientes, puntos y canjes",
        "Descuentos programados, banners y métricas de visitas"
      ],
      "stack": [
        "Supabase",
        "JavaScript",
        "CRUD",
        "Autenticación"
      ],
      "link": "https://allggames.github.io/host-menu/admin/",
      "kind": "Panel privado",
      "description": "Panel de gestión del catálogo, clientes y fidelización.",
      "linkLabel": "Abrir administrador del menú",
      "private": true
    },
    {
      "id": "host-games-admin",
      "brand": "HOST Posadas",
      "title": "Administrador de juegos HOST",
      "summary": "Panel privado que centraliza la operación de Raspá y Ganá, la ruleta y el calendario de Adviento de HOST.",
      "features": [
        "Raspá y Ganá: búsqueda y verificación de códigos, premios pendientes, entregados y vencidos",
        "Ruleta: activación diaria, historial de participaciones y control de premios",
        "Navidad: activación del calendario, edición de premios por día y clientes que los reclamaron",
        "Control de canjes y seguimiento de resultados desde un único lugar"
      ],
      "stack": [
        "JavaScript",
        "Supabase",
        "Gestión de premios",
        "Autenticación"
      ],
      "link": "https://allggames.github.io/host-raspa-y-gana/admin/",
      "linkLabel": "Abrir administrador de juegos",
      "kind": "Panel privado",
      "private": true
    },
    {
      "id": "publicas",
      "brand": "Club del Funk + Fraternidad Club",
      "title": "Portal de públicas y anticipadas",
      "summary": "Directorio web para encontrar y contactar a las públicas oficiales, con perfiles administrables conectados a una base de datos.",
      "features": [
        "Buscador responsive y acceso a Instagram y WhatsApp",
        "Administración con autenticación y control de permisos",
        "Alta, edición, eliminación y orden de perfiles",
        "Activación de perfiles y configuración del evento",
        "Registro de clics y totales de interacción por perfil"
      ],
      "stack": [
        "HTML",
        "CSS",
        "JavaScript",
        "Supabase",
        "REST API",
        "Auth"
      ],
      "link": "https://allggames.github.io/publicas-fiesta/",
      "kind": "Desarrollo web",
      "linkLabel": "Abrir portal de públicas"
    },
    {
      "id": "host-crm",
      "brand": "HOST Posadas",
      "title": "CRM de conversaciones",
      "summary": "Prototipo de una herramienta para organizar la atención al cliente mediante embudos, etiquetas y notas internas.",
      "features": [
        "Vistas de chats y embudos Kanban",
        "Arrastre de conversaciones entre etapas",
        "Etiquetas persistentes y notas internas",
        "Interfaz de chat y gestión de clientes"
      ],
      "stack": [
        "UX/UI",
        "JavaScript",
        "Prototipo"
      ],
      "link": null,
      "kind": "Prototipo"
    },
    {
      "id": "atenea-web",
      "brand": "Atenea",
      "title": "Atenea Web",
      "summary": "Prototipo de interfaz web conectado a Google Sheets.",
      "features": [
        "Interfaz de consulta y formularios",
        "Comunicación con una API mediante fetch",
        "Integración con Google Sheets"
      ],
      "stack": [
        "HTML",
        "JavaScript",
        "Google Sheets",
        "API"
      ],
      "link": null,
      "kind": "Prototipo"
    },
    {
      "id": "atenea-transferencias",
      "brand": "Atenea",
      "title": "Plataforma de gestión de transferencias",
      "summary": "Sistema web de registro, control y conciliación de transferencias integrado con Google Sheets.",
      "features": [
        "Dashboard con indicadores de las últimas 24 horas y actualización automática",
        "Registro de nuevas transferencias y anotaciones",
        "Carga de datos y archivos CSV de billetera",
        "Conciliación de movimientos: coincidencias, pendientes y sin match",
        "Reportes de control y gestión de cierre"
      ],
      "stack": [
        "Google Apps Script",
        "Google Sheets",
        "HTML",
        "JavaScript"
      ],
      "link": null,
      "kind": "Sistema de gestión"
    }
  ],
  "host_games": [
    {
      "title": "Raspá y ganá",
      "brand": "HOST",
      "summary": "Raspaditas digitales, códigos QR únicos, premios, vencimientos y canjes.",
      "link": "https://allggames.github.io/host-raspa-y-gana/",
      "private": false,
      "preview": "assets/games/host-raspa-y-gana.jpg"
    },
    {
      "title": "Ruleta de premios",
      "brand": "HOST",
      "summary": "Animaciones, premios ponderados, participación diaria y gestión de resultados.",
      "link": "https://allggames.github.io/ruletahost/",
      "private": true,
      "preview": "assets/host-wheel-1.jpg",
      "previewKind": "Arte de campaña"
    },
    {
      "title": "Calendario de Adviento",
      "brand": "HOST",
      "summary": "Calendario de 25 días con activación diaria y recuperación del premio.",
      "link": "https://allggames.github.io/navidad-host/",
      "private": false,
      "preview": "assets/games/navidad-host.jpg"
    },
    {
      "title": "Prode HOST",
      "brand": "HOST",
      "summary": "Formulario de predicción deportiva, validación de datos y envío a Google Sheets.",
      "link": null,
      "private": false,
      "preview": "assets/games/prodehost.jpg"
    }
  ],
  "atenea_games": [
    {
      "title": "Ruleta de premios",
      "brand": "Atenea",
      "summary": "Ruleta interactiva, pantalla de carga y resultados.",
      "link": "https://allggames.github.io/ruletaat/",
      "private": false,
      "preview": "assets/games/ruletaat.jpg"
    },
    {
      "title": "Elegí una estrella",
      "brand": "Atenea",
      "summary": "Selección interactiva con cielo animado y pantalla de carga.",
      "link": null,
      "private": false,
      "preview": "assets/games/elegituestrellaat.jpg"
    },
    {
      "title": "Duckat",
      "brand": "Atenea y afines",
      "summary": "Juego arcade de feria con blancos móviles y contador de puntuación.",
      "link": null,
      "private": false,
      "preview": "assets/games/duckat.jpg",
      "previewKind": "Pantalla inicial"
    },
    {
      "title": "Spartan Glory",
      "brand": "Atenea y afines",
      "summary": "Juego de movimiento y obstáculos con canvas y estética espartana.",
      "link": null,
      "private": false,
      "preview": "assets/games/flappyspartan.jpg",
      "previewKind": "Pantalla inicial"
    },
    {
      "title": "Reserva de Cristal",
      "brand": "Atenea y afines",
      "summary": "Dinámica de selección de diamantes con efectos animados.",
      "link": null,
      "private": false,
      "preview": "assets/games/bovedadecristalagos.jpg"
    },
    {
      "title": "Dados del Tesoro",
      "brand": "Atenea",
      "summary": "Dados interactivos y escenas 3D desarrolladas con Three.js.",
      "link": null,
      "private": false,
      "preview": "assets/atenea-5.jpg",
      "previewKind": "Arte de campaña"
    },
    {
      "title": "Reserva de Campeones",
      "brand": "Atenea y afines",
      "summary": "Selección de pelotas con temática futbolística.",
      "link": null,
      "private": false,
      "preview": "assets/games/ballonagos.jpg"
    },
    {
      "title": "Prode Atenea",
      "brand": "Atenea",
      "summary": "Formulario de pronósticos con integración a Google Sheets.",
      "link": null,
      "private": false,
      "preview": "assets/games/prodeatenea.jpg"
    },
    {
      "title": "Golpea al Topo",
      "brand": "Atenea",
      "summary": "Juego de reacción con puntuación y tiempo restante.",
      "link": null,
      "private": false,
      "preview": "assets/games/whackamole.jpg"
    },
    {
      "title": "Laberinto del Tesoro",
      "brand": "Atenea",
      "summary": "Juego de laberinto con una interfaz adaptada a la temática.",
      "link": null,
      "private": false,
      "preview": "assets/games/laberintoatenea.jpg"
    },
    {
      "title": "Cofre de premios",
      "brand": "Atenea",
      "summary": "Flujo de ingreso de usuario y apertura animada de un cofre.",
      "link": null,
      "private": false,
      "preview": "assets/games/cofretemplo.jpg",
      "previewKind": "Pantalla inicial"
    }
  ],
  "other_games": [
    {
      "title": "Tateti de la suerte",
      "brand": "Nexus / afines",
      "summary": "Partidas contra un oponente automático y marcador.",
      "link": "https://allggames.github.io/tateti/",
      "private": false,
      "preview": "assets/games/tateti.jpg",
      "previewKind": "Pantalla inicial"
    },
    {
      "title": "Dado Fugitivo",
      "brand": "Spirita",
      "summary": "Desafío con dados y escenas tridimensionales.",
      "link": null,
      "private": false,
      "preview": "assets/games/encontraeldadoagos.jpg",
      "previewKind": "Pantalla inicial"
    },
    {
      "title": "Arcoíris de luces",
      "brand": "Experimento interactivo",
      "summary": "Guirnalda digital con elementos SVG interactivos.",
      "link": null,
      "private": false,
      "preview": "assets/games/lucesestrelladas.jpg"
    },
    {
      "title": "Elegí una estrella",
      "brand": "Versión alternativa",
      "summary": "Selección de estrellas con canvas, efectos y animaciones.",
      "link": null,
      "private": false,
      "preview": "assets/games/elegituestrella.jpg"
    },
    {
      "title": "Pascua",
      "brand": "Experiencia temática",
      "summary": "Proyecto HTML de la serie de experiencias de Pascua.",
      "link": null,
      "private": false,
      "preview": "assets/games/pascua.jpg"
    }
  ],
  "flyers": [
    {
      "brand": "HOST Posadas",
      "label": "Campañas y promociones",
      "images": [
        {
          "src": "assets/host-advent-1.jpg",
          "caption": "Calendario de Adviento",
          "w": 844,
          "h": 1500,
          "title": "Calendario de Adviento"
        },
        {
          "src": "assets/host-menu-1.jpg",
          "caption": "Lanzamiento · Menú digital",
          "w": 844,
          "h": 1500,
          "title": "Lanzamiento · Menú digital"
        },
        {
          "src": "assets/host-wheel-1.jpg",
          "caption": "Ruleta de premios",
          "w": 844,
          "h": 1500,
          "title": "Ruleta de premios"
        }
      ]
    },
    {
      "brand": "Fraternidad Club / FDD",
      "label": "Comunicación de eventos",
      "images": [
        {
          "src": "assets/fdd-3.jpg",
          "caption": "Canje de pulseras VIP y Ultra",
          "w": 844,
          "h": 1500,
          "title": "Canje de pulseras VIP y Ultra"
        },
        {
          "src": "assets/fdd-2.jpg",
          "caption": "Ingresos anticipados",
          "w": 844,
          "h": 1500,
          "title": "Ingresos anticipados"
        },
        {
          "src": "assets/fdd-6.jpg",
          "caption": "Entrada y DNI",
          "w": 1254,
          "h": 1254,
          "title": "Entrada y DNI"
        }
      ]
    },
    {
      "brand": "Atenea",
      "label": "Campañas",
      "images": [
        {
          "src": "assets/atenea-5.jpg",
          "caption": "Dados del Tesoro",
          "w": 844,
          "h": 1500,
          "title": "Dados del Tesoro"
        },
        {
          "src": "assets/atenea-topo.jpg",
          "caption": "Golpea al Topo",
          "w": 1000,
          "h": 1500,
          "title": "Golpea al Topo"
        },
        {
          "src": "assets/atenea-primavera.jpg",
          "caption": "Sorteo Primavera",
          "w": 844,
          "h": 1500,
          "title": "Sorteo Primavera"
        }
      ]
    }
  ],
  "design": [],
  "motion": []
};
